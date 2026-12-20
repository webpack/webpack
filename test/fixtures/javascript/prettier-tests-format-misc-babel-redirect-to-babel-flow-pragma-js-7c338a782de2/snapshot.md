## tokenizes: tokens

```
comment[0,16|2,14|0,2]/* name[18,21] =[22,23] {[24,25] string[25,28|26,27]="1" :[28,29] name[29,32] }[32,33] comment[34,54|36,54|34,36]// end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExpressionStatement[18,33]
    expression: AssignmentExpression[18,33] operator="="
      left: Identifier[18,21] name="foo"
      right: ObjectExpression[24,33]
        properties: Property[25,32] kind="init"
          key: Literal[25,28] value="1" raw="\"1\""
          value: Identifier[29,32] name="bar"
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
/**
 * @flow
 */

foo = {"1":bar} // "1" should quoted

```
