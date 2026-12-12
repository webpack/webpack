## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] comment[20,25|22,23|20,22]/* string[26,31|27,30]="bar" ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,19]
    declaration: Identifier[15,19] name="from"
  body[1]: ExpressionStatement[26,32]
    expression: Literal[26,31] value="bar" raw="'bar'"
```

## prints {"mode":"beautify"}: code

```
export default from;
"bar";
```

## prints {"mode":"minify"}: code

```
export default from;"bar";
```

## prints {"mode":"copy"}: code

```
export default from /*
*/ 'bar';

```
