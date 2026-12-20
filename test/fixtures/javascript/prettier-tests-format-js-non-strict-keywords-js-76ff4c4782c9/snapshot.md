## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] name[14,21] ([21,22] string[22,34|23,33]="../package" )[34,35] ;[35,36] comment[38,67|40,65|38,40]/* function[68,76] name[77,87] ([87,88] )[88,89] {[90,91] return[93,99] string[100,113|101,112]="StringGainz" ;[113,114] }[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="script"
  body[0]: VariableDeclaration[0,36] kind="var"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,11] name="package"
      init: CallExpression[14,35]
        callee: Identifier[14,21] name="require"
        arguments: Literal[22,34] value="../package" raw="'../package'"
  body[1]: FunctionDeclaration[68,116]
    id: Identifier[77,87] name="myFunction"
    body: BlockStatement[90,116]
      body: ReturnStatement[93,114]
        argument: Literal[100,113] value="StringGainz" raw="'StringGainz'"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'package' is reserved (1:4)
```
