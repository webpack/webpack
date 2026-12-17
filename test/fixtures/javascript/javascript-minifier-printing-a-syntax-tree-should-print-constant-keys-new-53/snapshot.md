## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] return[21,27] ([27,28] function[28,36] ([36,37] name[37,38] )[38,39] {[39,40] name[40,43] name[44,45] =[45,46] ([46,47] function[47,55] ([55,56] name[56,57] )[57,58] {[58,59] if[59,61] ([61,62] name[62,63] )[63,64] return[64,70] num[71,72] ;[72,73] name[73,74] ([74,75] name[75,76] )[76,77] }[77,78] )[78,79] ([79,80] name[80,81] )[81,82] ;[82,83] name[83,86] name[87,88] =[88,89] new[89,92] function[93,101] ([101,102] name[102,103] )[103,104] {[104,105] if[105,107] ([107,108] name[108,109] )[109,110] return[110,116] {[116,117] name[117,118] :[118,119] num[119,120] }[120,121] ;[121,122] this[122,126] .[126,127] name[127,128] =[128,129] num[129,130] }[130,131] ([131,132] name[132,133] )[133,134] ;[134,135] return[135,141] [[141,142] name[142,143] ,[143,144] name[144,145] ][145,146] }[146,147] )[147,148] ([148,149] num[149,150] )[150,151] }[151,152] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body: ExportNamedDeclaration[0,152]
    declaration: FunctionDeclaration[7,152]
      id: Identifier[16,17] name="t"
      params: Identifier[18,19] name="r"
      body: BlockStatement[20,152]
        body: ReturnStatement[21,151]
          argument: CallExpression[27,151]
            callee: FunctionExpression[28,147]
              params: Identifier[37,38] name="y"
              body: BlockStatement[39,147]
                body[0]: VariableDeclaration[40,83] kind="let"
                  declarations: VariableDeclarator[44,82]
                    id: Identifier[44,45] name="a"
                    init: CallExpression[46,82]
                      callee: FunctionExpression[47,78]
                        params: Identifier[56,57] name="x"
                        body: BlockStatement[58,78]
                          body[0]: IfStatement[59,73]
                            test: Identifier[62,63] name="x"
                            consequent: ReturnStatement[64,73]
                              argument: Literal[71,72] value=7 raw="7"
                          body[1]: ExpressionStatement[73,77]
                            expression: CallExpression[73,77]
                              callee: Identifier[73,74] name="r"
                              arguments: Identifier[75,76] name="x"
                      arguments: Identifier[80,81] name="y"
                body[1]: VariableDeclaration[83,135] kind="let"
                  declarations: VariableDeclarator[87,134]
                    id: Identifier[87,88] name="c"
                    init: NewExpression[89,134]
                      callee: FunctionExpression[93,131]
                        params: Identifier[102,103] name="x"
                        body: BlockStatement[104,131]
                          body[0]: IfStatement[105,122]
                            test: Identifier[108,109] name="x"
                            consequent: ReturnStatement[110,122]
                              argument: ObjectExpression[116,121]
                                properties: Property[117,120] kind="init"
                                  key: Identifier[117,118] name="b"
                                  value: Literal[119,120] value=9 raw="9"
                          body[1]: ExpressionStatement[122,130]
                            expression: AssignmentExpression[122,130] operator="="
                              left: MemberExpression[122,128]
                                object: ThisExpression[122,126]
                                property: Identifier[127,128] name="b"
                              right: Literal[129,130] value=0 raw="0"
                      arguments: Identifier[132,133] name="y"
                body[2]: ReturnStatement[135,146]
                  argument: ArrayExpression[141,146]
                    elements[0]: Identifier[142,143] name="a"
                    elements[1]: Identifier[144,145] name="c"
            arguments: Literal[149,150] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export function t(r) {
  return function (y) {
    let a =
      function (x) {
        if (x) return 7;
        r(x);
      }(y);
    let c =
      new function (x) {
        if (x) return { b: 9 };
        this.b = 0;
      }(y);
    return [a, c];
  }(1);
}
```

## prints {"mode":"minify"}: code

```
export function t(r){return function(y){let a=function(x){if(x)return 7;r(x)}(y);let c=new function(x){if(x)return{b:9};this.b=0}(y);return[a,c]}(1)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function t(n){return[7,new function(n){if(n)return{b:9};this.b=0}(1)]}
```

## prints {"mode":"copy"}: code

```
export function t(r){return(function(y){let a=(function(x){if(x)return 7;r(x)})(y);let c=new function(x){if(x)return{b:9};this.b=0}(y);return[a,c]})(1)}
```
