## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,15] )[15,16] {[17,18] if[20,22] ([23,24] name[24,25] )[25,26] return[27,33] {[34,35] name[36,40] }[41,42] ;[42,43] if[45,47] ([48,49] name[49,50] )[50,51] return[52,58] {[59,60] string[61,67|62,66]="body" :[67,68] name[69,73] }[74,75] ;[75,76] if[78,80] ([81,82] name[82,83] )[83,84] return[85,91] {[92,93] name[94,98] :[98,99] name[100,104] }[105,106] ;[106,107] }[108,109] function[110,118] name[119,120] ([120,121] name[121,125] )[125,126] {[127,128] if[130,132] ([133,134] name[134,135] )[135,136] return[137,143] {[144,145] name[146,150] }[151,152] ;[152,153] if[155,157] ([158,159] name[159,160] )[160,161] return[162,168] {[169,170] name[171,175] ([175,176] )[176,177] {[178,179] }[179,180] }[181,182] ;[182,183] }[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: FunctionDeclaration[0,109]
    id: Identifier[9,10] name="f"
    params: Identifier[11,15] name="body"
    body: BlockStatement[17,109]
      body[0]: IfStatement[20,43]
        test: Identifier[24,25] name="a"
        consequent: ReturnStatement[27,43]
          argument: ObjectExpression[34,42]
            properties: Property[36,40] shorthand kind="init"
              key: Identifier[36,40] name="body"
              value: Identifier[36,40] name="body"
      body[1]: IfStatement[45,76]
        test: Identifier[49,50] name="b"
        consequent: ReturnStatement[52,76]
          argument: ObjectExpression[59,75]
            properties: Property[61,73] kind="init"
              key: Literal[61,67] value="body" raw="\"body\""
              value: Identifier[69,73] name="body"
      body[2]: IfStatement[78,107]
        test: Identifier[82,83] name="c"
        consequent: ReturnStatement[85,107]
          argument: ObjectExpression[92,106]
            properties: Property[94,104] kind="init"
              key: Identifier[94,98] name="body"
              value: Identifier[100,104] name="body"
  body[1]: FunctionDeclaration[110,185]
    id: Identifier[119,120] name="g"
    params: Identifier[121,125] name="body"
    body: BlockStatement[127,185]
      body[0]: IfStatement[130,153]
        test: Identifier[134,135] name="a"
        consequent: ReturnStatement[137,153]
          argument: ObjectExpression[144,152]
            properties: Property[146,150] shorthand kind="init"
              key: Identifier[146,150] name="body"
              value: Identifier[146,150] name="body"
      body[1]: IfStatement[155,183]
        test: Identifier[159,160] name="b"
        consequent: ReturnStatement[162,183]
          argument: ObjectExpression[169,182]
            properties: Property[171,180] method kind="init"
              key: Identifier[171,175] name="body"
              value: FunctionExpression[175,180]
                body: BlockStatement[178,180]
```

## prints {"mode":"beautify"}: code

```
function f(body) {
  if (a) return { body: body };
  if (b) return { body: body };
  if (c) return { body: body };
}
function g(body) {
  if (a) return { body: body };
  if (b) return { body() {} };
}
```

## prints {"mode":"minify"}: code

```
function f(body){if(a)return{body:body};if(b)return{body:body};if(c)return{body:body}}function g(body){if(a)return{body:body};if(b)return{body(){}}}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(body){if(a||b||c)return{body}}function g(body){if(a)return{body};if(b)return{body(){}}}
```

## prints {"mode":"copy"}: code

```
function f(body) {
	if (a) return { body };
	if (b) return { "body": body };
	if (c) return { body: body };
}
function g(body) {
	if (a) return { body };
	if (b) return { body() {} };
}

```
