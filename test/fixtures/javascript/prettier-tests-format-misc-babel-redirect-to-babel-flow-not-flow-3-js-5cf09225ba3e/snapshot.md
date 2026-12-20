## tokenizes: tokens

```
name[0,1] =[2,3] string[4,14|5,13]="  @flow " name[15,18] =[19,20] {[21,22] string[22,25|23,24]="1" :[25,26] name[26,29] }[29,30] comment[31,53|33,53|31,33]// end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="a"
      right: Literal[4,14] value="  @flow " raw="\"  @flow \""
  body[1]: ExpressionStatement[15,30]
    expression: AssignmentExpression[15,30] operator="="
      left: Identifier[15,18] name="foo"
      right: ObjectExpression[21,30]
        properties: Property[22,29] kind="init"
          key: Literal[22,25] value="1" raw="\"1\""
          value: Identifier[26,29] name="bar"
```

## prints {"mode":"beautify"}: code

```
a = "  @flow ";
foo = { 1: bar };
```

## prints {"mode":"minify"}: code

```
a="  @flow ";foo={1:bar};
```

## prints {"mode":"copy"}: code

```
a = "  @flow "
foo = {"1":bar} // "1" should unquoted

```
