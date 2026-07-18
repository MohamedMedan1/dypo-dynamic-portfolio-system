import { UserService } from "@/user/user.service";
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class GetUserInterceptor implements NestInterceptor{
  constructor(private readonly userService: UserService) { }
  
  async intercept(context: ExecutionContext, next: CallHandler<any>): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const user = await this.userService.findOne(request.userId);

    request["currentUser"] = user;

    return next.handle();
  }
}