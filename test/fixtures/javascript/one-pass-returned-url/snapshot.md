## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] ([21,22] )[22,23] =>[24,26] {[27,28] if[33,35] ([36,37] true[37,41] )[41,42] {[43,44] name[53,56] name[57,60] =[61,62] string[63,68|64,67]="api" ;[68,69] name[78,81] _=[82,84] string[85,88|86,87]="/" ;[88,89] return[98,104] new[105,108] name[109,112] ([112,113] name[113,116] ,[116,117] string[118,139|119,138]="https://example.com" )[139,140] .[140,141] name[141,149] ([149,150] )[150,151] ;[151,152] }[157,158] }[159,160] ;[160,161] name[162,165] name[166,169] =[170,171] name[172,184] ([184,185] )[185,186] ;[186,187] name[188,195] .[195,196] name[196,199] ([199,200] name[200,203] )[203,204] ;[204,205] end=206
```

## parses: tree

```
Program[0,206] sourceType="module"
  body[0]: VariableDeclaration[0,161] kind="const"
    declarations: VariableDeclarator[6,160]
      id: Identifier[6,18] name="miniDynamics"
      init: ArrowFunctionExpression[21,160]
        body: BlockStatement[27,160]
          body: IfStatement[33,158]
            test: Literal[37,41] value=true raw="true"
            consequent: BlockStatement[43,158]
              body[0]: VariableDeclaration[53,69] kind="let"
                declarations: VariableDeclarator[57,68]
                  id: Identifier[57,60] name="url"
                  init: Literal[63,68] value="api" raw="\"api\""
              body[1]: ExpressionStatement[78,89]
                expression: AssignmentExpression[78,88] operator="+="
                  left: Identifier[78,81] name="url"
                  right: Literal[85,88] value="/" raw="\"/\""
              body[2]: ReturnStatement[98,152]
                argument: CallExpression[105,151]
                  callee: MemberExpression[105,149]
                    object: NewExpression[105,140]
                      callee: Identifier[109,112] name="URL"
                      arguments[0]: Identifier[113,116] name="url"
                      arguments[1]: Literal[118,139] value="https://example.com" raw="\"https://example.com\""
                    property: Identifier[141,149] name="toString"
  body[1]: VariableDeclaration[162,187] kind="let"
    declarations: VariableDeclarator[166,186]
      id: Identifier[166,169] name="url"
      init: CallExpression[172,186]
        callee: Identifier[172,184] name="miniDynamics"
  body[2]: ExpressionStatement[188,205]
    expression: CallExpression[188,204]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments: Identifier[200,203] name="url"
```

## prints {"mode":"minify"}: code

```
const miniDynamics=()=>{if(true){let url="api";url+="/";return new URL(url,"https://example.com").toString()}};let url=miniDynamics();console.log(url);
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
let url=new URL("api/","https://example.com").toString();console.log(url);
```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":true}: code

```
let url=new URL("api/","https://example.com").toString();console.log(url);
```
