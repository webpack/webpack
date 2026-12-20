## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,64] .[64,65] name[65,75] ||[76,78] [[79,80] ][80,81] ;[81,82] const[83,88] name[89,90] =[91,92] name[93,147] .[147,148] name[148,158] ||[159,161] {[162,163] }[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: VariableDeclaration[0,82] kind="const"
    declarations: VariableDeclarator[6,81]
      id: Identifier[6,7] name="a"
      init: LogicalExpression[10,81] operator="||"
        left: MemberExpression[10,75]
          object: Identifier[10,64] name="someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong"
          property: Identifier[65,75] name="Expression"
        right: ArrayExpression[79,81]
  body[1]: VariableDeclaration[83,165] kind="const"
    declarations: VariableDeclarator[89,164]
      id: Identifier[89,90] name="b"
      init: LogicalExpression[93,164] operator="||"
        left: MemberExpression[93,158]
          object: Identifier[93,147] name="someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong"
          property: Identifier[148,158] name="Expression"
        right: ObjectExpression[162,164]
```

## prints {"mode":"beautify"}: code

```
const a =
  someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong.Expression || [];
const b =
  someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong.Expression || {};
```

## prints {"mode":"minify"}: code

```
const a=someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong.Expression||[];const b=someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong.Expression||{};
```

## prints {"mode":"copy"}: code

```
const a = someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong.Expression || [];
const b = someVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeryVeLong.Expression || {};

```
