## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] regexp[7,10|8,9]=/"/ .[10,11] name[11,15] ([15,16] name[16,17] )[17,18] ;[18,19] import[20,26] string[27,32|28,31]="./a" ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: IfStatement[0,19]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,19]
      expression: CallExpression[7,18]
        callee: MemberExpression[7,15]
          object: Literal[7,10] raw="/\"/"
          property: Identifier[11,15] name="test"
        arguments: Identifier[16,17] name="a"
  body[1]: ImportDeclaration[20,33]
    source: Literal[27,32] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
if (a) /"/.test(a);
import "./a";
```

## prints {"mode":"minify"}: code

```
if(a)/"/.test(a);import"./a";
```

## prints {"mode":"copy"}: code

```
if (a) /"/.test(a); import "./a";
```
