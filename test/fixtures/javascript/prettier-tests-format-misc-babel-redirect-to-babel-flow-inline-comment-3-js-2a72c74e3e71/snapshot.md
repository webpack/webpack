## tokenizes: tokens

```
comment[0,19|2,19|0,2]// comment[20,48|22,48|20,22]// name[50,53] =[54,55] {[56,57] string[57,60|58,59]="1" :[60,61] name[61,64] }[64,65] comment[66,86|68,86|66,68]// end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: ExpressionStatement[50,65]
    expression: AssignmentExpression[50,65] operator="="
      left: Identifier[50,53] name="foo"
      right: ObjectExpression[56,65]
        properties: Property[57,64] kind="init"
          key: Literal[57,60] value="1" raw="\"1\""
          value: Identifier[61,64] name="bar"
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
//  another comment
//                     @flow

foo = {"1":bar} // "1" should quoted

```
