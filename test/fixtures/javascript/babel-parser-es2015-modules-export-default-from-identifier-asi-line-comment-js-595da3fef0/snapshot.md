## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] comment[20,30|22,30|20,22]// string[31,36|32,35]="bar" ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,19]
    declaration: Identifier[15,19] name="from"
  body[1]: ExpressionStatement[31,37]
    expression: Literal[31,36] value="bar" raw="\"bar\""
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
export default from // comment
"bar";

```
