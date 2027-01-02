## tokenizes: tokens

```
name[0,1] =[2,3] typeof[4,10] name[11,12] ==/!=/===/!==[13,16] string[17,28|18,27]="undefined" ;[28,29] name[30,33] name[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,29]
    expression: AssignmentExpression[0,28] operator="="
      left: Identifier[0,1] name="v"
      right: BinaryExpression[4,28] operator="!=="
        left: UnaryExpression[4,12] prefix operator="typeof"
          argument: Identifier[11,12] name="x"
        right: Literal[17,28] value="undefined" raw="'undefined'"
  body[1]: VariableDeclaration[30,35] kind="let"
    declarations: VariableDeclarator[34,35]
      id: Identifier[34,35] name="x"
```

## prints {"mode":"beautify"}: code

```
v = typeof x !== "undefined";
let x;
```

## prints {"mode":"minify"}: code

```
v=typeof x!=="undefined";let x;
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
v=`u`>typeof x;let x;
```

## prints {"mode":"copy"}: code

```
v = typeof x !== 'undefined'; let x

```
