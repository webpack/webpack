## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,7] name="m"
      init: Identifier[10,16] name="module"
  body[1]: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
const m = module;
{}
```

## prints {"mode":"minify"}: code

```
const m=module;{}
```

## prints {"mode":"copy"}: code

```
const m = module
{}

```
