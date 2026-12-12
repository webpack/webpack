## tokenizes: tokens

```
comment[0,30|2,30|0,2]// name[32,35] =[36,37] {[38,39] string[39,42|40,41]="1" :[42,43] name[43,46] }[46,47] comment[48,68|50,68|48,50]// end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ExpressionStatement[32,47]
    expression: AssignmentExpression[32,47] operator="="
      left: Identifier[32,35] name="foo"
      right: ObjectExpression[38,47]
        properties: Property[39,46] kind="init"
          key: Literal[39,42] value="1" raw="\"1\""
          value: Identifier[43,46] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo = { 1: bar };
```

## prints {"mode":"minify"}: code

```
foo={1:bar};
```

## prints {"mode":"copy"}: code

```
//                     @noflow

foo = {"1":bar} // "1" should quoted

```
