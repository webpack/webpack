## tokenizes: tokens

```
name[0,1] =[2,3] name[4,14] ([14,15] string[15,43|16,42]="3.333333333333333333333333" )[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: AssignmentExpression[0,44] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,44]
        callee: Identifier[4,14] name="parseFloat"
        arguments: Literal[15,43] value="3.333333333333333333333333" raw="'3.333333333333333333333333'"
```

## prints {"mode":"beautify"}: code

```
x = parseFloat("3.333333333333333333333333");
```

## prints {"mode":"minify"}: code

```
x=parseFloat("3.333333333333333333333333");
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
x=3.3333333333333335;
```

## prints {"mode":"copy"}: code

```
x = parseFloat('3.333333333333333333333333')
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
x=3.3333333333333335;
```

## prints {"mode":"minify","compress":{"evaluate":false}}: code

```
x=parseFloat("3.333333333333333333333333");
```

## prints {"mode":"minify","compress":{"defaults":false}}: code

```
x=parseFloat("3.333333333333333333333333");
```

## prints {"mode":"minify","compress":{"pristineGlobals":false}}: code

```
x=parseFloat("3.333333333333333333333333");
```
