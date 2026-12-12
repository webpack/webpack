## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[17,18] function[18,26] ([26,27] name[27,28] )[28,29] {[29,30] return[30,36] string[36,39|37,38]="S" +/-[39,40] name[40,41] }[41,42] ;[42,43] var[43,46] name[47,48] =[48,49] num[49,50] ;[50,51] name[51,58] .[58,59] name[59,62] ([62,63] name[63,69] ([69,70] string[70,73|71,72]="a" +/-[73,74] name[74,75] )[75,76] )[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: ExpressionStatement[0,43]
    expression: AssignmentExpression[0,42] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="String"
      right: FunctionExpression[18,42]
        params: Identifier[27,28] name="v"
        body: BlockStatement[29,42]
          body: ReturnStatement[30,41]
            argument: BinaryExpression[36,41] operator="+"
              left: Literal[36,39] value="S" raw="\"S\""
              right: Identifier[40,41] name="v"
  body[1]: VariableDeclaration[43,51] kind="var"
    declarations: VariableDeclarator[47,50]
      id: Identifier[47,48] name="x"
      init: Literal[49,50] value=1 raw="1"
  body[2]: ExpressionStatement[51,77]
    expression: CallExpression[51,77]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments: CallExpression[63,76]
        callee: Identifier[63,69] name="String"
        arguments: BinaryExpression[70,75] operator="+"
          left: Literal[70,73] value="a" raw="\"a\""
          right: Identifier[74,75] name="x"
```

## prints {"mode":"beautify"}: code

```
globalThis.String =
  function(v) {
    return "S" + v;
  };
var x = 1;
console.log(String("a" + x));
```

## prints {"mode":"minify"}: code

```
globalThis.String=function(v){return"S"+v};var x=1;console.log(String("a"+x));
```

## prints {"mode":"minify","compress":{"pristineGlobals":true},"mangle":false}: code

```
globalThis.String=function(v){return"S"+v};var x=1;console.log(String("a"+x));
```

## prints {"mode":"copy"}: code

```
globalThis.String=function(v){return"S"+v};var x=1;console.log(String("a"+x))
```
