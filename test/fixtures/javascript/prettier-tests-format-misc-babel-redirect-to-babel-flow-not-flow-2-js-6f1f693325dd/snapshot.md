## tokenizes: tokens

```
comment[0,12|2,12|0,2]// name[14,17] =[18,19] {[20,21] string[21,24|22,23]="1" :[24,25] name[25,28] }[28,29] comment[30,52|32,52|30,32]// end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ExpressionStatement[14,29]
    expression: AssignmentExpression[14,29] operator="="
      left: Identifier[14,17] name="foo"
      right: ObjectExpression[20,29]
        properties: Property[21,28] kind="init"
          key: Literal[21,24] value="1" raw="\"1\""
          value: Identifier[25,28] name="bar"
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
// @flowflow

foo = {"1":bar} // "1" should unquoted

```
