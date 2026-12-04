## tokenizes: tokens

```
export[7,13] const[14,19] {[19,20] name[20,23] ,[23,24] name[24,29] ,[29,30] ...[30,33] name[33,40] }[40,41] =[41,42] name[42,45] export[52,58] var[59,62] name[63,64] ,[64,65] {[66,67] name[68,69] }[70,71] =[72,73] {[74,75] }[75,76] ;[76,77] export[85,91] var[92,95] {[96,97] name[98,100] ,[100,101] name[102,104] :[104,105] {[106,107] name[108,109] }[110,111] }[112,113] =[114,115] {[116,117] name[118,120] :[120,121] {[122,123] }[123,124] }[125,126] ,[126,127] name[128,130] =[131,132] {[133,134] }[134,135] ;[135,136] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: ExportNamedDeclaration[7,45]
    declaration: VariableDeclaration[14,45] kind="const"
      declarations: VariableDeclarator[19,45]
        id: ObjectPattern[19,41]
          properties[0]: Property[20,23] shorthand kind="init"
            key: Identifier[20,23] name="URI"
            value: Identifier[20,23] name="URI"
          properties[1]: Property[24,29] shorthand kind="init"
            key: Identifier[24,29] name="Utils"
            value: Identifier[24,29] name="Utils"
          properties[2]: RestElement[30,40]
            argument: Identifier[33,40] name="Another"
        init: Identifier[42,45] name="LIB"
  body[1]: ExportNamedDeclaration[52,77]
    declaration: VariableDeclaration[59,77] kind="var"
      declarations[0]: VariableDeclarator[63,64]
        id: Identifier[63,64] name="p"
      declarations[1]: VariableDeclarator[66,76]
        id: ObjectPattern[66,71]
          properties: Property[68,69] shorthand kind="init"
            key: Identifier[68,69] name="z"
            value: Identifier[68,69] name="z"
        init: ObjectExpression[74,76]
  body[2]: ExportNamedDeclaration[85,136]
    declaration: VariableDeclaration[92,136] kind="var"
      declarations[0]: VariableDeclarator[96,126]
        id: ObjectPattern[96,113]
          properties[0]: Property[98,100] shorthand kind="init"
            key: Identifier[98,100] name="aa"
            value: Identifier[98,100] name="aa"
          properties[1]: Property[102,111] kind="init"
            key: Identifier[102,104] name="qq"
            value: ObjectPattern[106,111]
              properties: Property[108,109] shorthand kind="init"
                key: Identifier[108,109] name="z"
                value: Identifier[108,109] name="z"
        init: ObjectExpression[116,126]
          properties: Property[118,124] kind="init"
            key: Identifier[118,120] name="qq"
            value: ObjectExpression[122,124]
      declarations[1]: VariableDeclarator[128,135]
        id: Identifier[128,130] name="pp"
        init: ObjectExpression[133,135]
```

## parses: errors

```
warning[108,109]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'z' (5:29)
```
