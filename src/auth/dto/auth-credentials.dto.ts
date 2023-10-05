import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

const PASSWORD_RULE = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-={}[\]:;"'<>,.?/\\|`~]{10,64}$/;

export class AuthCredentialsDto {
  @IsString()
  @MinLength(3)
  @MaxLength(24)
  @Matches(/^[a-zA-Z0-9._-]+$/, {
    message: 'username may contain letters, digits, dot, underscore and dash',
  })
  username: string;

  @IsString()
  @MinLength(10)
  @MaxLength(64)
  @Matches(PASSWORD_RULE, {
    message:
      'password must be 10-64 characters and contain at least one letter and one digit',
  })
  password: string;
}
