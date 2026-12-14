## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,22|13,21]="some-url" ;[22,23] import[24,30] ([30,31] comment[31,49|33,47|31,33]/* name[50,53] )[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: Identifier[6,9] name="bar"
      init: Literal[12,22] value="some-url" raw="\"some-url\""
  body[1]: ExpressionStatement[24,55]
    expression: ImportExpression[24,54]
      source: Identifier[50,53] name="bar"
```

## prints {"mode":"beautify"}: code

```
const bar = "some-url";
import(bar);
```

## prints {"mode":"minify"}: code

```
const bar="some-url";import(bar);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
const bar=`some-url`;import(`some-url`);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
const bar=`some-url`;import(`some-url`);
```

## prints {"mode":"copy"}: code

```
const bar = "some-url";
import(/* @vite-ignore */ bar);

```
