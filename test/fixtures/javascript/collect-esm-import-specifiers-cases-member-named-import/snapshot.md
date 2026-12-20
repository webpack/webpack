## tokenizes: tokens

```
name[0,1] .[1,2] import[2,8] ([8,9] string[9,17|10,16]="./nope" )[17,18] ;[18,19] name[20,21] .[21,22] export[22,28] ;[28,29] import[30,36] string[37,42|38,41]="./a" ;[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: MemberExpression[0,8]
        object: Identifier[0,1] name="a"
        property: Identifier[2,8] name="import"
      arguments: Literal[9,17] value="./nope" raw="\"./nope\""
  body[1]: ExpressionStatement[20,29]
    expression: MemberExpression[20,28]
      object: Identifier[20,21] name="a"
      property: Identifier[22,28] name="export"
  body[2]: ImportDeclaration[30,43]
    source: Literal[37,42] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
a.import("./nope");
a.export;
import "./a";
```

## prints {"mode":"minify"}: code

```
a.import("./nope");a.export;import"./a";
```

## prints {"mode":"copy"}: code

```
a.import("./nope"); a.export; import "./a";
```
