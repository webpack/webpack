## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! comment[20,39|22,39|20,22]// comment[40,68|42,68|40,42]// name[70,73] =[74,75] {[76,77] string[77,80|78,79]="1" :[80,81] name[81,84] }[84,85] comment[86,106|88,106|86,88]// end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body: ExpressionStatement[70,85]
    expression: AssignmentExpression[70,85] operator="="
      left: Identifier[70,73] name="foo"
      right: ObjectExpression[76,85]
        properties: Property[77,84] kind="init"
          key: Literal[77,80] value="1" raw="\"1\""
          value: Identifier[81,84] name="bar"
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
//  another comment
//                     @flow

foo = {"1":bar} // "1" should quoted

```
