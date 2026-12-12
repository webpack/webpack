## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[10,13] =[14,15] {[16,17] string[17,20|18,19]="1" :[20,21] name[21,24] }[24,25] comment[26,46|28,46|26,28]// end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: ExpressionStatement[10,25]
    expression: AssignmentExpression[10,25] operator="="
      left: Identifier[10,13] name="foo"
      right: ObjectExpression[16,25]
        properties: Property[17,24] kind="init"
          key: Literal[17,20] value="1" raw="\"1\""
          value: Identifier[21,24] name="bar"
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
// @flow

foo = {"1":bar} // "1" should quoted

```
