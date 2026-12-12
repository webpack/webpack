## tokenizes: tokens

```
name[0,3] =[4,5] {[6,7] string[7,10|8,9]="1" :[10,11] name[11,14] }[14,15] comment[16,38|18,38|16,18]// end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,3] name="foo"
      right: ObjectExpression[6,15]
        properties: Property[7,14] kind="init"
          key: Literal[7,10] value="1" raw="\"1\""
          value: Identifier[11,14] name="bar"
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
foo = {"1":bar} // "1" should unquoted

```
