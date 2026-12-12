## tokenizes: tokens

```
name[0,3] {[4,5] name[6,7] ,[7,8] name[9,10] ,[10,11] }[12,13] =[14,15] name[16,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,20] kind="let"
    declarations: VariableDeclarator[4,19]
      id: ObjectPattern[4,13]
        properties[0]: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="x"
          value: Identifier[6,7] name="x"
        properties[1]: Property[9,10] shorthand kind="init"
          key: Identifier[9,10] name="y"
          value: Identifier[9,10] name="y"
      init: Identifier[16,19] name="obj"
```

## prints {"mode":"beautify"}: code

```
let { x, y } = obj;
```

## prints {"mode":"minify"}: code

```
let{x,y}=obj;
```

## prints {"mode":"copy"}: code

```
let { x, y, } = obj;

```
