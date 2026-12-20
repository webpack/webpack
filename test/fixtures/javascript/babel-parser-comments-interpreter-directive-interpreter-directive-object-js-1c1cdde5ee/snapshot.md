## tokenizes: tokens

```
comment[0,25|2,25|0,2]#! var[27,30] {[31,32] name[33,38] }[39,40] =[41,42] name[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: VariableDeclaration[27,45] kind="var"
    declarations: VariableDeclarator[31,44]
      id: ObjectPattern[31,40]
        properties: Property[33,38] shorthand kind="init"
          key: Identifier[33,38] name="spawn"
          value: Identifier[33,38] name="spawn"
      init: Identifier[43,44] name="x"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env babel-node
var { spawn } = x;
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env babel-node
var{spawn}=x;
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env babel-node

var { spawn } = x;

```
