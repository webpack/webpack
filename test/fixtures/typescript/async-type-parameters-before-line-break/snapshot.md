## blanks: code

```
const f = async (  
 value   ) => value;
const g = async    
(value);

```

## writes TypeScript's nodes: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,39] expression async
        typeParameters: TSTypeParameterDeclaration[16,19]
          params: TSTypeParameter[17,18]
            name: Identifier[17,18] name="T"
        params: Identifier[21,29] name="value"
          typeAnnotation: TSTypeAnnotation[26,29]
            typeAnnotation: TSTypeReference[28,29]
              typeName: Identifier[28,29] name="T"
        body: Identifier[34,39] name="value"
  body[1]: VariableDeclaration[41,69] kind="const"
    declarations: VariableDeclarator[47,68]
      id: Identifier[47,48] name="g"
      init: CallExpression[51,68]
        callee: Identifier[51,56] name="async"
        typeArguments: TSTypeParameterInstantiation[57,60]
          params: TSTypeReference[58,59]
            typeName: Identifier[58,59] name="T"
        arguments: Identifier[62,67] name="value"
```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,15] ([16,17] name[21,26] )[29,30] =>[31,33] name[34,39] ;[39,40] const[41,46] name[47,48] =[49,50] name[51,56] ([61,62] name[62,67] )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,39] expression async
        params: Identifier[21,26] name="value"
        body: Identifier[34,39] name="value"
  body[1]: VariableDeclaration[41,69] kind="const"
    declarations: VariableDeclarator[47,68]
      id: Identifier[47,48] name="g"
      init: CallExpression[51,68]
        callee: Identifier[51,56] name="async"
        arguments: Identifier[62,67] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = async (value) => value;
const g = async(value);
```

## prints {"mode":"minify"}: code

```
const f=async value=>value;const g=async(value);
```

## prints {"mode":"copy"}: code

```
const f = async (  
 value   ) => value;
const g = async    
(value);

```

## prints {"typescript":true,"mode":"beautify"}: code

```
const f = async <T>(value: T) => value;
const g = async<T>(value);
```

## prints {"typescript":true,"mode":"minify"}: code

```
const f=async<T>(value:T)=>value;const g=async<T>(value);
```
