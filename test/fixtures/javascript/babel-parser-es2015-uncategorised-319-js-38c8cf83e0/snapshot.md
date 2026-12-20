## tokenizes: tokens

```
var[0,3] name[4,14]="_𐒦" =[15,16] num[17,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,20] kind="var"
    declarations: VariableDeclarator[4,19]
      id: Identifier[4,14] name="_𐒦"
      init: Literal[17,19] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
var _𐒦 = 10;
```

## prints {"mode":"minify"}: code

```
var _𐒦=10;
```

## prints {"mode":"copy"}: code

```
var _\u{104A6} = 10;
```
