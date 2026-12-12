## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! comment[20,70|22,68|20,22]/* name[72,75] =[76,77] {[78,79] string[79,82|80,81]="1" :[82,83] name[83,86] }[86,87] comment[88,108|90,108|88,90]// end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: ExpressionStatement[72,87]
    expression: AssignmentExpression[72,87] operator="="
      left: Identifier[72,75] name="foo"
      right: ObjectExpression[78,87]
        properties: Property[79,86] kind="init"
          key: Literal[79,82] value="1" raw="\"1\""
          value: Identifier[83,86] name="bar"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
foo = { 1: bar };
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
foo={1:bar};
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
/**
 * @format
 *                      @noflow
 */

foo = {"1":bar} // "1" should quoted

```
