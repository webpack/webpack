## tokenizes: tokens

```
comment[0,33|2,31|0,2]/* name[35,38] =[39,40] {[41,42] string[42,45|43,44]="1" :[45,46] name[46,49] }[49,50] comment[51,71|53,71|51,53]// end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: ExpressionStatement[35,50]
    expression: AssignmentExpression[35,50] operator="="
      left: Identifier[35,38] name="foo"
      right: ObjectExpression[41,50]
        properties: Property[42,49] kind="init"
          key: Literal[42,45] value="1" raw="\"1\""
          value: Identifier[46,49] name="bar"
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
/*                     @noflow */

foo = {"1":bar} // "1" should quoted

```
