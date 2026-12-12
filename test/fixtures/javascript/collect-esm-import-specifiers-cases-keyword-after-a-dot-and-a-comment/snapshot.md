## tokenizes: tokens

```
name[0,1] .[1,2] comment[2,9|4,7|2,4]/* import[9,15] ([15,16] string[16,24|17,23]="./nope" )[24,25] ;[25,26] import[27,33] string[34,39|35,38]="./a" ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,26]
    expression: CallExpression[0,25]
      callee: MemberExpression[0,15]
        object: Identifier[0,1] name="a"
        property: Identifier[9,15] name="import"
      arguments: Literal[16,24] value="./nope" raw="\"./nope\""
  body[1]: ImportDeclaration[27,40]
    source: Literal[34,39] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
a.import("./nope");
import "./a";
```

## prints {"mode":"minify"}: code

```
a.import("./nope");import"./a";
```

## prints {"mode":"copy"}: code

```
a./* c */import("./nope"); import "./a";
```
