## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[15,19] num[20,21] :[21,22] name[27,34] .[34,35] name[35,38] ([38,39] string[39,42|40,41]="1" )[42,43] comment[48,58|50,58|48,50]// }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: SwitchStatement[0,60]
    discriminant: Identifier[8,9] name="x"
    cases: SwitchCase[15,43]
      test: Literal[20,21] value=1 raw="1"
      consequent: ExpressionStatement[27,43]
        expression: CallExpression[27,43]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments: Literal[39,42] value="1" raw="'1'"
```

## prints {"mode":"beautify"}: code

```
switch (x) {
  case 1:
    console.log("1");
}
```

## prints {"mode":"minify"}: code

```
switch(x){case 1:console.log("1")}
```

## prints {"mode":"copy"}: code

```
switch (x) {
  case 1:
    console.log('1')
    // comment
}

```
