## blanks: code

```
const before = (a 
	     ) => {};
const inside = (a  
    ) => {};

```

## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] ([15,16] name[16,17] )[25,26] =>[27,29] {[30,31] }[31,32] ;[32,33] const[34,39] name[40,46] =[47,48] ([49,50] name[50,51] )[58,59] =>[60,62] {[63,64] }[64,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,12] name="before"
      init: ArrowFunctionExpression[15,32]
        params: Identifier[16,17] name="a"
        body: BlockStatement[30,32]
  body[1]: VariableDeclaration[34,66] kind="const"
    declarations: VariableDeclarator[40,65]
      id: Identifier[40,46] name="inside"
      init: ArrowFunctionExpression[49,65]
        params: Identifier[50,51] name="a"
        body: BlockStatement[63,65]
```

## prints {"mode":"beautify"}: code

```
const before = (a) => {};
const inside = (a) => {};
```

## prints {"mode":"minify"}: code

```
const before=a=>{};const inside=a=>{};
```

## prints {"mode":"copy"}: code

```
const before = (a 
	     ) => {};
const inside = (a  
    ) => {};

```

## writes TypeScript's nodes: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,12] name="before"
      init: ArrowFunctionExpression[15,32]
        params: Identifier[16,17] name="a"
        returnType: TSTypeAnnotation[20,26]
          typeAnnotation: TSVoidKeyword[22,26]
        body: BlockStatement[30,32]
  body[1]: VariableDeclaration[34,66] kind="const"
    declarations: VariableDeclarator[40,65]
      id: Identifier[40,46] name="inside"
      init: ArrowFunctionExpression[49,65]
        params: Identifier[50,51] name="a"
        returnType: TSTypeAnnotation[52,59]
          typeAnnotation: TSVoidKeyword[55,59]
        body: BlockStatement[63,65]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const before = (a): void => {};
const inside = (a): void => {};
```

## prints {"typescript":true,"mode":"minify"}: code

```
const before=(a):void=>{};const inside=(a):void=>{};
```
