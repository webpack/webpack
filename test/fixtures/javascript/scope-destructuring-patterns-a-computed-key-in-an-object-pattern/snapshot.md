## tokenizes: tokens

```
var[0,3] {[4,5] [[6,7] name[7,8] ][8,9] :[9,10] name[11,12] }[13,14] =[15,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: ObjectPattern[4,14]
        properties: Property[6,12] computed kind="init"
          key: Identifier[7,8] name="k"
          value: Identifier[11,12] name="v"
      init: Identifier[17,18] name="o"
```

## prints {"mode":"beautify"}: code

```
var { [k]: v } = o;
```

## prints {"mode":"minify"}: code

```
var{[k]:v}=o;
```
