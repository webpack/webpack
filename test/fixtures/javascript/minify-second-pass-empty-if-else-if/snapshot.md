## tokenizes: tokens

```
export[0,6] function[7,15] name[16,21] ([21,22] name[22,26] )[26,27] {[28,29] if[31,33] ([34,35] typeof[35,41] name[42,46] ==/!=/===/!==[47,50] string[51,61|52,60]="function" )[61,62] {[63,64] }[66,67] else[68,72] if[73,75] ([76,77] typeof[77,83] name[84,88] ==/!=/===/!==[89,92] string[93,101|94,100]="object" ||[102,104] name[105,109] .[109,110] name[110,114] ==/!=/===/!==[115,118] num[119,120] )[120,121] {[122,123] return[126,132] ;[132,133] }[135,136] name[138,145] .[145,146] name[146,149] ([149,150] name[150,154] )[154,155] ;[155,156] }[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
  body: ExportNamedDeclaration[0,158]
    declaration: FunctionDeclaration[7,158]
      id: Identifier[16,21] name="check"
      params: Identifier[22,26] name="type"
      body: BlockStatement[28,158]
        body[0]: IfStatement[31,136]
          test: BinaryExpression[35,61] operator="==="
            left: UnaryExpression[35,46] prefix operator="typeof"
              argument: Identifier[42,46] name="type"
            right: Literal[51,61] value="function" raw="\"function\""
          consequent: BlockStatement[63,67]
          alternate: IfStatement[73,136]
            test: LogicalExpression[77,120] operator="||"
              left: BinaryExpression[77,101] operator="!=="
                left: UnaryExpression[77,88] prefix operator="typeof"
                  argument: Identifier[84,88] name="type"
                right: Literal[93,101] value="object" raw="\"object\""
              right: BinaryExpression[105,120] operator="!=="
                left: MemberExpression[105,114]
                  object: Identifier[105,109] name="type"
                  property: Identifier[110,114] name="kind"
                right: Literal[119,120] value=1 raw="1"
            consequent: BlockStatement[122,136]
              body: ReturnStatement[126,133]
        body[1]: ExpressionStatement[138,156]
          expression: CallExpression[138,155]
            callee: MemberExpression[138,149]
              object: Identifier[138,145] name="console"
              property: Identifier[146,149] name="log"
            arguments: Identifier[150,154] name="type"
```

## prints {"mode":"minify"}: code

```
export function check(type){if(typeof type==="function"){}else if(typeof type!=="object"||type.kind!==1){return}console.log(type)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function check(type){if(!("function"==typeof type))if("object"!=typeof type||type.kind!==1)return;console.log(type)}
```
