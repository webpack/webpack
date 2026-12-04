## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,13|9,12]="abc" end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,5] name="x"
      init: Literal[8,13] value="abc" raw="\"abc\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
var x="abc";
```

## parses {"options":{"ranges":false,"locations":true}}: estree

```
Program[0,13](body=[VariableDeclaration[0,13](declarations=[VariableDeclarator[4,13](id=Identifier[4,5](name="x") init=Literal[8,13](value="abc" raw="\"abc\""))] kind="var")] sourceType="script")
```
