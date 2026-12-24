import { ForbiddenException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { User } from '../users/entities/user.entity';
import { ChatController } from './chat.controller';
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';

describe('ChatController', () => {
  let controller: ChatController;
  const isUserMember = jest.fn();
  const createAndBroadcastMessage = jest.fn();
  const user = { id: 'user-1' } as User;
  const dto = { chatRoomId: 'room-1', content: 'hi' };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChatController],
      providers: [
        { provide: ChatService, useValue: { isUserMember } },
        { provide: ChatGateway, useValue: { createAndBroadcastMessage } },
      ],
    })
      .useMocker(() => ({}))
      .compile();

    controller = module.get<ChatController>(ChatController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('sends a message as the current user', async () => {
    isUserMember.mockResolvedValue(true);
    createAndBroadcastMessage.mockResolvedValue({ id: 'message-1' });

    await expect(controller.sendMessage(dto, user)).resolves.toEqual({
      id: 'message-1',
    });
    expect(createAndBroadcastMessage).toHaveBeenCalledWith(dto, 'user-1');
  });

  it('rejects messages from non-members', async () => {
    isUserMember.mockResolvedValue(false);

    await expect(controller.sendMessage(dto, user)).rejects.toThrow(
      ForbiddenException,
    );
    expect(createAndBroadcastMessage).not.toHaveBeenCalled();
  });
});
