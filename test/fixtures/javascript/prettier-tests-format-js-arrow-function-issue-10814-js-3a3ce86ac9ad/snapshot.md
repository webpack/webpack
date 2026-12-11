## tokenizes: tokens

```
const[0,5] name[6,26] =[27,28] name[29,34] ([35,36] name[39,46] ,[46,47] {[50,51] name[52,70] =[71,72] false[73,78] }[79,80] ,[80,81] comment[84,125|86,125|84,86]// )[126,127] =>[128,130] {[131,132] const[135,140] name[141,151] =[152,153] name[154,167] ([167,168] name[168,186] )[186,187] ;[187,188] }[189,190] ;[190,191] end=192
```

## parses: tree

```
Program[0,192] sourceType="module"
  body: VariableDeclaration[0,191] kind="const"
    declarations: VariableDeclarator[6,190]
      id: Identifier[6,26] name="fastifyLoggerOptions"
      init: ArrowFunctionExpression[29,190] async
        params[0]: Identifier[39,46] name="fastify"
        params[1]: ObjectPattern[50,80]
          properties: Property[52,78] shorthand kind="init"
            key: Identifier[52,70] name="skip2xxHttpLogging"
            value: AssignmentPattern[52,78]
              left: Identifier[52,70] name="skip2xxHttpLogging"
              right: Literal[73,78] value=false raw="false"
        body: BlockStatement[131,190]
          body: VariableDeclaration[135,188] kind="const"
            declarations: VariableDeclarator[141,187]
              id: Identifier[141,151] name="middleware"
              init: CallExpression[154,187]
                callee: Identifier[154,167] name="getMiddleware"
                arguments: Identifier[168,186] name="skip2xxHttpLogging"
```

## prints {"mode":"beautify"}: code

```
const fastifyLoggerOptions =
  async (fastify, { skip2xxHttpLogging = false }) => {
    const middleware = getMiddleware(skip2xxHttpLogging);
  };
```

## prints {"mode":"minify"}: code

```
const fastifyLoggerOptions=async(fastify,{skip2xxHttpLogging=false})=>{const middleware=getMiddleware(skip2xxHttpLogging)};
```

## prints {"mode":"copy"}: code

```
const fastifyLoggerOptions = async (
  fastify,
  { skip2xxHttpLogging = false },
  // eslint-disable-next-line require-await
) => {
  const middleware = getMiddleware(skip2xxHttpLogging);
};

```
