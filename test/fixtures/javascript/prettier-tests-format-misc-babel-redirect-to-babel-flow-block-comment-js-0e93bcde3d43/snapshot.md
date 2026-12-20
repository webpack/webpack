## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* name[13,16] =[17,18] {[19,20] string[20,23|21,22]="1" :[23,24] name[24,27] }[27,28] comment[29,49|31,49|29,31]// end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[13,28]
    expression: AssignmentExpression[13,28] operator="="
      left: Identifier[13,16] name="foo"
      right: ObjectExpression[19,28]
        properties: Property[20,27] kind="init"
          key: Literal[20,23] value="1" raw="\"1\""
          value: Identifier[24,27] name="bar"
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
/* @flow */

foo = {"1":bar} // "1" should quoted

```
