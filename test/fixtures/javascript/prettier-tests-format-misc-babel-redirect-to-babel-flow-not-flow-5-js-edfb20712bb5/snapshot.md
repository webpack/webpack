## tokenizes: tokens

```
comment[0,20|2,20|0,2]#! name[21,24] =[25,26] {[27,28] string[28,31|29,30]="1" :[31,32] name[32,35] }[35,36] comment[37,59|39,59|37,39]// end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: ExpressionStatement[21,36]
    expression: AssignmentExpression[21,36] operator="="
      left: Identifier[21,24] name="foo"
      right: ObjectExpression[27,36]
        properties: Property[28,35] kind="init"
          key: Literal[28,31] value="1" raw="\"1\""
          value: Identifier[32,35] name="bar"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env @flow
foo = { 1: bar };
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env @flow
foo={1:bar};
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env @flow
foo = {"1":bar} // "1" should unquoted

```
