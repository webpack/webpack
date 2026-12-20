## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[14,15] :[15,16] string[17,20|18,19]="1" ,[20,21] comment[22,34|24,34|22,24]// name[37,38] :[38,39] string[40,43|41,42]="2" ,[43,44] comment[45,57|47,57|45,47]// name[60,61] :[61,62] string[63,66|64,65]="3" ,[66,67] comment[68,80|70,80|68,70]// }[81,82] ;[82,83] comment[84,96|86,96|84,86]// end=97
```

## parses: tree

```
Program[0,97] sourceType="module"
  body: VariableDeclaration[0,83] kind="var"
    declarations: VariableDeclarator[4,82]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,82]
        properties[0]: Property[14,20] kind="init"
          key: Identifier[14,15] name="a"
          value: Literal[17,20] value="1" raw="'1'"
        properties[1]: Property[37,43] kind="init"
          key: Identifier[37,38] name="b"
          value: Literal[40,43] value="2" raw="'2'"
        properties[2]: Property[60,66] kind="init"
          key: Identifier[60,61] name="c"
          value: Literal[63,66] value="3" raw="'3'"
```

## prints {"mode":"beautify"}: code

```
var obj = {
  a: "1",
  b: "2",
  c: "3",
};
```

## prints {"mode":"minify"}: code

```
var obj={a:"1",b:"2",c:"3"};
```

## prints {"mode":"copy"}: code

```
var obj = {
  a: '1', // comment 1
  b: '2', // comment 2
  c: '3', // comment 3
}; // comment 4

```
