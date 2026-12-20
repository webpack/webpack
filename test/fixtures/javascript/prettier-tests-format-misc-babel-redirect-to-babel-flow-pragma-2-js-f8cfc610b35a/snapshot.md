## tokenizes: tokens

```
comment[0,39|2,37|0,2]/* name[41,44] =[45,46] {[47,48] string[48,51|49,50]="1" :[51,52] name[52,55] }[55,56] comment[57,77|59,77|57,59]// end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExpressionStatement[41,56]
    expression: AssignmentExpression[41,56] operator="="
      left: Identifier[41,44] name="foo"
      right: ObjectExpression[47,56]
        properties: Property[48,55] kind="init"
          key: Literal[48,51] value="1" raw="\"1\""
          value: Identifier[52,55] name="bar"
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
 *                      @noflow
 */

foo = {"1":bar} // "1" should quoted

```
