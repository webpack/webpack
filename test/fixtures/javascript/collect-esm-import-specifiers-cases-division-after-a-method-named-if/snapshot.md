## tokenizes: tokens

```
name[0,1] .[1,2] if[2,4] ([4,5] name[5,6] )[6,7] regexp[8,25|9,24]=/ 2; const s = "/ string[25,36|26,35]="; import " .[36,37] /[37,38] name[38,39] error[39,41]:unterminated-string end=39
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="/"
      left: CallExpression[0,7]
        callee: MemberExpression[0,4]
          object: Identifier[0,1] name="a"
          property: Identifier[2,4] name="if"
        arguments: Identifier[5,6] name="b"
      right: Literal[10,11] value=2 raw="2"
  body[1]: VariableDeclaration[13,27] kind="const"
    declarations: VariableDeclarator[19,26]
      id: Identifier[19,20] name="s"
      init: Literal[23,26] value="/" raw="\"/\""
  body[2]: ImportDeclaration[28,41]
    source: Literal[35,40] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
a.if(b) / 2;
const s = "/";
import "./a";
```

## prints {"mode":"minify"}: code

```
a.if(b)/2;const s="/";import"./a";
```

## prints {"mode":"copy"}: code

```
a.if(b) / 2; const s = "/"; import "./a";
```
