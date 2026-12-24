import { Test, TestingModule } from '@nestjs/testing';
import { Request, Response } from 'express';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  const googleLogin = jest.fn();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: { googleLogin } }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('redirects to the frontend Google callback page with the token', async () => {
    googleLogin.mockResolvedValue({ access_token: 'token-1' });
    const redirect = jest.fn();

    await controller.googleAuthCallback(
      { user: {} } as Request,
      { redirect } as unknown as Response,
    );

    expect(redirect).toHaveBeenCalledWith(
      expect.stringMatching(/\/auth\/google\/callback\?token=token-1$/),
    );
  });
});
