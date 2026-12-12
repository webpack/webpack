## tokenizes: tokens

```
name[0,1] =[2,3] string[4,17|5,16]="  // @flow " name[18,21] =[22,23] {[24,25] string[25,28|26,27]="1" :[28,29] name[29,32] }[32,33] comment[34,56|36,56|34,36]// end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="a"
      right: Literal[4,17] value="  // @flow " raw="\"  // @flow \""
  body[1]: ExpressionStatement[18,33]
    expression: AssignmentExpression[18,33] operator="="
      left: Identifier[18,21] name="foo"
      right: ObjectExpression[24,33]
        properties: Property[25,32] kind="init"
          key: Literal[25,28] value="1" raw="\"1\""
          value: Identifier[29,32] name="bar"
```

## prints {"mode":"beautify"}: code

```
a = "  // @flow ";
foo = { 1: bar };
```

## prints {"mode":"minify"}: code

```
a="  // @flow ";foo={1:bar};
```

## prints {"mode":"copy"}: code

```
a = "  // @flow "
foo = {"1":bar} // "1" should unquoted

```
