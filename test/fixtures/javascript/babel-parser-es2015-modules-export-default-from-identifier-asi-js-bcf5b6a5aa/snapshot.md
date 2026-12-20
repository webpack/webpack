## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] string[20,25|21,24]="bar" ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,19]
    declaration: Identifier[15,19] name="from"
  body[1]: ExpressionStatement[20,26]
    expression: Literal[20,25] value="bar" raw="\"bar\""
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
export default from
"bar";

```
