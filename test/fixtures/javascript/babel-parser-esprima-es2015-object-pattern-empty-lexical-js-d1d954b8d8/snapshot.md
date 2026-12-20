## tokenizes: tokens

```
name[0,3] {[4,5] }[5,6] =[7,8] num[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,10]
      id: ObjectPattern[4,6]
      init: Literal[9,10] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let {} = 0;
```

## prints {"mode":"minify"}: code

```
let{}=0;
```

## prints {"mode":"copy"}: code

```
let {} = 0

```
