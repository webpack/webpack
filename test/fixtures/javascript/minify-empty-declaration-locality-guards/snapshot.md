## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] }[32,33] name[34,41] .[41,42] name[42,45] ([45,46] name[46,51] .[51,52] name[52,56] +/-[57,58] string[59,62|60,61]=":" +/-[63,64] name[65,70] .[70,71] name[71,77] +/-[78,79] string[80,83|81,82]=":" +/-[84,85] name[86,90] .[90,91] name[91,95] +/-[96,97] string[98,101|99,100]=":" +/-[102,103] name[104,108] .[108,109] name[109,115] )[115,116] ;[116,117] function[118,126] name[127,131] ([131,132] )[132,133] {[134,135] }[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,33]
    id: Identifier[23,28] name="alpha"
    body: BlockStatement[31,33]
  body[2]: ExpressionStatement[34,117]
    expression: CallExpression[34,116]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments: BinaryExpression[46,115] operator="+"
        left: BinaryExpression[46,101] operator="+"
          left: BinaryExpression[46,95] operator="+"
            left: BinaryExpression[46,83] operator="+"
              left: BinaryExpression[46,77] operator="+"
                left: BinaryExpression[46,62] operator="+"
                  left: MemberExpression[46,56]
                    object: Identifier[46,51] name="alpha"
                    property: Identifier[52,56] name="name"
                  right: Literal[59,62] value=":" raw="\":\""
                right: MemberExpression[65,77]
                  object: Identifier[65,70] name="alpha"
                  property: Identifier[71,77] name="length"
              right: Literal[80,83] value=":" raw="\":\""
            right: MemberExpression[86,95]
              object: Identifier[86,90] name="beta"
              property: Identifier[91,95] name="name"
          right: Literal[98,101] value=":" raw="\":\""
        right: MemberExpression[104,115]
          object: Identifier[104,108] name="beta"
          property: Identifier[109,115] name="length"
  body[3]: FunctionDeclaration[118,136]
    id: Identifier[127,131] name="beta"
    body: BlockStatement[134,136]
```

## prints {"mode":"beautify"}: code

```
"use strict";
function alpha() {}
console.log(
  alpha.name + ":" + alpha.length + ":" + beta.name + ":" + beta.length
);
function beta() {}
```

## prints {"mode":"minify"}: code

```
"use strict";function alpha(){}console.log(alpha.name+":"+alpha.length+":"+beta.name+":"+beta.length);function beta(){}
```

## prints {"mode":"minify","compress":{"hoist_funs":false},"mangle":false,"sourceType":"script","module":false}: code

```
"use strict";function alpha(){}console.log(alpha.name+":"+0+":"+beta.name+":"+0);function beta(){}
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"sourceType":"script","module":false}: code

```
"use strict";function alpha(){}console.log(alpha.name+":"+0+":"+beta.name+":"+0);function beta(){}
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false,"sourceType":"script","module":false}: code

```
"use strict";function alpha(){}console.log(alpha.name+":"+0+":"+beta.name+":"+0);function beta(){}
```

## prints {"mode":"minify","compress":{"defaults":false,"hoist_funs":true,"inline":true,"sequences":true},"mangle":false,"sourceType":"script","module":false}: code

```
"use strict";function alpha(){}function beta(){}console.log(alpha.name+":"+0+":"+beta.name+":"+0);
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"script","module":false}: code

```
"use strict";function alpha(){}function beta(){}console.log(alpha.name+":"+0+":"+beta.name+":"+0);
```

## prints {"mode":"copy"}: code

```
"use strict";
function alpha() {}
console.log(alpha.name + ":" + alpha.length + ":" + beta.name + ":" + beta.length);
function beta() {}

```
