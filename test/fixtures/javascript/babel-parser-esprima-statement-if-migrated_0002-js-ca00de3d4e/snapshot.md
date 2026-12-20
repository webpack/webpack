## tokenizes: tokens

```
if[0,2] ([3,4] name[4,11] )[11,12] var[13,16] name[17,18] =[19,20] num[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: IfStatement[0,23]
    test: Identifier[4,11] name="morning"
    consequent: VariableDeclaration[13,23] kind="var"
      declarations: VariableDeclarator[17,22]
        id: Identifier[17,18] name="x"
        init: Literal[21,22] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
if (morning) var x = 0;
```

## prints {"mode":"minify"}: code

```
if(morning)var x=0;
```

## prints {"mode":"copy"}: code

```
if (morning) var x = 0;

```
