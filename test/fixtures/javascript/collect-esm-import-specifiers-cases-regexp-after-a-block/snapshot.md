## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] }[8,9] regexp[10,13|11,12]=/"/ .[13,14] name[14,18] ([18,19] name[19,20] )[20,21] ;[21,22] import[23,29] string[30,35|31,34]="./a" ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: IfStatement[0,9]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,9]
  body[1]: ExpressionStatement[10,22]
    expression: CallExpression[10,21]
      callee: MemberExpression[10,18]
        object: Literal[10,13] raw="/\"/"
        property: Identifier[14,18] name="test"
      arguments: Identifier[19,20] name="a"
  body[2]: ImportDeclaration[23,36]
    source: Literal[30,35] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
if (a) {}
/"/.test(a);
import "./a";
```

## prints {"mode":"minify"}: code

```
if(a){}/"/.test(a);import"./a";
```

## prints {"mode":"copy"}: code

```
if (a) {}
/"/.test(a); import "./a";
```
