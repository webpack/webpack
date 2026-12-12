## tokenizes: tokens

```
name[0,1] ?.[1,3] import[3,9] ([9,10] string[10,18|11,17]="./nope" )[18,19] ;[19,20] import[21,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: ChainExpression[0,19]
      expression: CallExpression[0,19]
        callee: MemberExpression[0,9] optional
          object: Identifier[0,1] name="a"
          property: Identifier[3,9] name="import"
        arguments: Literal[10,18] value="./nope" raw="\"./nope\""
  body[1]: ImportDeclaration[21,34]
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
a?.import("./nope");
import "./a";
```

## prints {"mode":"minify"}: code

```
a?.import("./nope");import"./a";
```

## prints {"mode":"copy"}: code

```
a?.import("./nope"); import "./a";
```
