## blanks: code

```
function returned() {
	return (  
		 value   ) => value;
}
function returnedAcrossParameters() {
	return (
   
   value   )    => value;
}
function thrown() {
	throw (   
		 value   ) => value;
}
function* yielded() {
	yield    (value   ) => value;
	yield     (value   ) => value;
	yield (  
		 value   ) => value;
	const a = yield    (value   )    => value;
	yield*    (value   ) => [value];
}
const called = f(   
	(value   ) => value);
const property = { return:    
	(value   ) => value };

```

## writes TypeScript's nodes: tree

```
Program[0,494] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,17] name="returned"
    body: BlockStatement[20,58]
      body: ReturnStatement[23,56]
        argument: ArrowFunctionExpression[30,55] expression
          typeParameters: TSTypeParameterDeclaration[30,33]
            params: TSTypeParameter[31,32]
              name: Identifier[31,32] name="T"
          params: Identifier[37,45] name="value"
            typeAnnotation: TSTypeAnnotation[42,45]
              typeAnnotation: TSTypeReference[44,45]
                typeName: Identifier[44,45] name="T"
          body: Identifier[50,55] name="value"
  body[1]: FunctionDeclaration[59,138]
    id: Identifier[68,92] name="returnedAcrossParameters"
    body: BlockStatement[95,138]
      body: ReturnStatement[98,136]
        argument: ArrowFunctionExpression[105,135] expression
          typeParameters: TSTypeParameterDeclaration[105,113]
            params: TSTypeParameter[109,110]
              name: Identifier[109,110] name="T"
          params: Identifier[114,122] name="value"
            typeAnnotation: TSTypeAnnotation[119,122]
              typeAnnotation: TSTypeReference[121,122]
                typeName: Identifier[121,122] name="T"
          returnType: TSTypeAnnotation[123,126]
            typeAnnotation: TSTypeReference[125,126]
              typeName: Identifier[125,126] name="T"
          body: Identifier[130,135] name="value"
  body[2]: FunctionDeclaration[139,195]
    id: Identifier[148,154] name="thrown"
    body: BlockStatement[157,195]
      body: ThrowStatement[160,193]
        argument: ArrowFunctionExpression[166,192] expression
          typeParameters: TSTypeParameterDeclaration[166,170]
            params: TSTypeParameter[167,168]
              name: Identifier[167,168] name="T"
          params: Identifier[174,182] name="value"
            typeAnnotation: TSTypeAnnotation[179,182]
              typeAnnotation: TSTypeReference[181,182]
                typeName: Identifier[181,182] name="T"
          body: Identifier[187,192] name="value"
  body[3]: FunctionDeclaration[196,394] generator
    id: Identifier[206,213] name="yielded"
    body: BlockStatement[216,394]
      body[0]: ExpressionStatement[219,248]
        expression: YieldExpression[219,247]
          argument: ArrowFunctionExpression[225,247] expression
            typeParameters: TSTypeParameterDeclaration[225,228]
              params: TSTypeParameter[226,227]
                name: Identifier[226,227] name="T"
            params: Identifier[229,237] name="value"
              typeAnnotation: TSTypeAnnotation[234,237]
                typeAnnotation: TSTypeReference[236,237]
                  typeName: Identifier[236,237] name="T"
            body: Identifier[242,247] name="value"
      body[1]: ExpressionStatement[250,280]
        expression: YieldExpression[250,279]
          argument: ArrowFunctionExpression[256,279] expression
            typeParameters: TSTypeParameterDeclaration[256,260]
              params: TSTypeParameter[257,258]
                name: Identifier[257,258] name="T"
            params: Identifier[261,269] name="value"
              typeAnnotation: TSTypeAnnotation[266,269]
                typeAnnotation: TSTypeReference[268,269]
                  typeName: Identifier[268,269] name="T"
            body: Identifier[274,279] name="value"
      body[2]: ExpressionStatement[282,314]
        expression: YieldExpression[282,313]
          argument: ArrowFunctionExpression[288,313] expression
            typeParameters: TSTypeParameterDeclaration[288,291]
              params: TSTypeParameter[289,290]
                name: Identifier[289,290] name="T"
            params: Identifier[295,303] name="value"
              typeAnnotation: TSTypeAnnotation[300,303]
                typeAnnotation: TSTypeReference[302,303]
                  typeName: Identifier[302,303] name="T"
            body: Identifier[308,313] name="value"
      body[3]: VariableDeclaration[316,358] kind="const"
        declarations: VariableDeclarator[322,357]
          id: Identifier[322,323] name="a"
          init: YieldExpression[326,357]
            argument: ArrowFunctionExpression[332,357] expression
              typeParameters: TSTypeParameterDeclaration[332,335]
                params: TSTypeParameter[333,334]
                  name: Identifier[333,334] name="T"
              params: Identifier[336,344] name="value"
                typeAnnotation: TSTypeAnnotation[341,344]
                  typeAnnotation: TSTypeReference[343,344]
                    typeName: Identifier[343,344] name="T"
              returnType: TSTypeAnnotation[345,348]
                typeAnnotation: TSTypeReference[347,348]
                  typeName: Identifier[347,348] name="T"
              body: Identifier[352,357] name="value"
      body[4]: ExpressionStatement[360,392]
        expression: YieldExpression[360,391] delegate
          argument: ArrowFunctionExpression[367,391] expression
            typeParameters: TSTypeParameterDeclaration[367,370]
              params: TSTypeParameter[368,369]
                name: Identifier[368,369] name="T"
            params: Identifier[371,379] name="value"
              typeAnnotation: TSTypeAnnotation[376,379]
                typeAnnotation: TSTypeReference[378,379]
                  typeName: Identifier[378,379] name="T"
            body: ArrayExpression[384,391]
              elements: Identifier[385,390] name="value"
  body[4]: VariableDeclaration[395,438] kind="const"
    declarations: VariableDeclarator[401,437]
      id: Identifier[401,407] name="called"
      init: CallExpression[410,437]
        callee: Identifier[410,411] name="f"
        arguments: ArrowFunctionExpression[412,436] expression
          typeParameters: TSTypeParameterDeclaration[412,415]
            params: TSTypeParameter[413,414]
              name: Identifier[413,414] name="T"
          params: Identifier[418,426] name="value"
            typeAnnotation: TSTypeAnnotation[423,426]
              typeAnnotation: TSTypeReference[425,426]
                typeName: Identifier[425,426] name="T"
          body: Identifier[431,436] name="value"
  body[5]: VariableDeclaration[439,493] kind="const"
    declarations: VariableDeclarator[445,492]
      id: Identifier[445,453] name="property"
      init: ObjectExpression[456,492]
        properties: Property[458,490] kind="init"
          key: Identifier[458,464] name="return"
          value: ArrowFunctionExpression[466,490] expression
            typeParameters: TSTypeParameterDeclaration[466,469]
              params: TSTypeParameter[467,468]
                name: Identifier[467,468] name="T"
            params: Identifier[472,480] name="value"
              typeAnnotation: TSTypeAnnotation[477,480]
                typeAnnotation: TSTypeReference[479,480]
                  typeName: Identifier[479,480] name="T"
            body: Identifier[485,490] name="value"
```

## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] )[18,19] {[20,21] return[23,29] ([30,31] name[37,42] )[45,46] =>[47,49] name[50,55] ;[55,56] }[57,58] function[59,67] name[68,92] ([92,93] )[93,94] {[95,96] return[98,104] ([105,106] name[114,119] )[122,123] =>[127,129] name[130,135] ;[135,136] }[137,138] function[139,147] name[148,154] ([154,155] )[155,156] {[157,158] throw[160,165] ([166,167] name[174,179] )[182,183] =>[184,186] name[187,192] ;[192,193] }[194,195] function[196,204] *[204,205] name[206,213] ([213,214] )[214,215] {[216,217] name[219,224] ([228,229] name[229,234] )[237,238] =>[239,241] name[242,247] ;[247,248] name[250,255] ([260,261] name[261,266] )[269,270] =>[271,273] name[274,279] ;[279,280] name[282,287] ([288,289] name[295,300] )[303,304] =>[305,307] name[308,313] ;[313,314] const[316,321] name[322,323] =[324,325] name[326,331] ([335,336] name[336,341] )[344,345] =>[349,351] name[352,357] ;[357,358] name[360,365] *[365,366] ([370,371] name[371,376] )[379,380] =>[381,383] [[384,385] name[385,390] ][390,391] ;[391,392] }[393,394] const[395,400] name[401,407] =[408,409] name[410,411] ([411,412] ([417,418] name[418,423] )[426,427] =>[428,430] name[431,436] )[436,437] ;[437,438] const[439,444] name[445,453] =[454,455] {[456,457] return[458,464] :[464,465] ([471,472] name[472,477] )[480,481] =>[482,484] name[485,490] }[491,492] ;[492,493] end=494
```

## parses: tree

```
Program[0,494] sourceType="module"
  body[0]: FunctionDeclaration[0,58]
    id: Identifier[9,17] name="returned"
    body: BlockStatement[20,58]
      body: ReturnStatement[23,56]
        argument: ArrowFunctionExpression[30,55] expression
          params: Identifier[37,42] name="value"
          body: Identifier[50,55] name="value"
  body[1]: FunctionDeclaration[59,138]
    id: Identifier[68,92] name="returnedAcrossParameters"
    body: BlockStatement[95,138]
      body: ReturnStatement[98,136]
        argument: ArrowFunctionExpression[105,135] expression
          params: Identifier[114,119] name="value"
          body: Identifier[130,135] name="value"
  body[2]: FunctionDeclaration[139,195]
    id: Identifier[148,154] name="thrown"
    body: BlockStatement[157,195]
      body: ThrowStatement[160,193]
        argument: ArrowFunctionExpression[166,192] expression
          params: Identifier[174,179] name="value"
          body: Identifier[187,192] name="value"
  body[3]: FunctionDeclaration[196,394] generator
    id: Identifier[206,213] name="yielded"
    body: BlockStatement[216,394]
      body[0]: ExpressionStatement[219,248]
        expression: YieldExpression[219,247]
          argument: ArrowFunctionExpression[228,247] expression
            params: Identifier[229,234] name="value"
            body: Identifier[242,247] name="value"
      body[1]: ExpressionStatement[250,280]
        expression: YieldExpression[250,279]
          argument: ArrowFunctionExpression[260,279] expression
            params: Identifier[261,266] name="value"
            body: Identifier[274,279] name="value"
      body[2]: ExpressionStatement[282,314]
        expression: YieldExpression[282,313]
          argument: ArrowFunctionExpression[288,313] expression
            params: Identifier[295,300] name="value"
            body: Identifier[308,313] name="value"
      body[3]: VariableDeclaration[316,358] kind="const"
        declarations: VariableDeclarator[322,357]
          id: Identifier[322,323] name="a"
          init: YieldExpression[326,357]
            argument: ArrowFunctionExpression[335,357] expression
              params: Identifier[336,341] name="value"
              body: Identifier[352,357] name="value"
      body[4]: ExpressionStatement[360,392]
        expression: YieldExpression[360,391] delegate
          argument: ArrowFunctionExpression[370,391] expression
            params: Identifier[371,376] name="value"
            body: ArrayExpression[384,391]
              elements: Identifier[385,390] name="value"
  body[4]: VariableDeclaration[395,438] kind="const"
    declarations: VariableDeclarator[401,437]
      id: Identifier[401,407] name="called"
      init: CallExpression[410,437]
        callee: Identifier[410,411] name="f"
        arguments: ArrowFunctionExpression[417,436] expression
          params: Identifier[418,423] name="value"
          body: Identifier[431,436] name="value"
  body[5]: VariableDeclaration[439,493] kind="const"
    declarations: VariableDeclarator[445,492]
      id: Identifier[445,453] name="property"
      init: ObjectExpression[456,492]
        properties: Property[458,490] kind="init"
          key: Identifier[458,464] name="return"
          value: ArrowFunctionExpression[471,490] expression
            params: Identifier[472,477] name="value"
            body: Identifier[485,490] name="value"
```

## prints {"mode":"beautify"}: code

```
function returned() {
  return (value) => value;
}
function returnedAcrossParameters() {
  return (value) => value;
}
function thrown() {
  throw (value) => value;
}
function* yielded() {
  yield (value) => value;
  yield (value) => value;
  yield (value) => value;
  const a = yield (value) => value;
  yield* (value) => [value];
}
const called = f((value) => value);
const property = { return: (value) => value };
```

## prints {"mode":"minify"}: code

```
function returned(){return value=>value}function returnedAcrossParameters(){return value=>value}function thrown(){throw value=>value}function*yielded(){yield value=>value;yield value=>value;yield value=>value;const a=yield value=>value;yield*value=>[value]}const called=f(value=>value);const property={return:value=>value};
```

## prints {"mode":"copy"}: code

```
function returned() {
	return (  
		 value   ) => value;
}
function returnedAcrossParameters() {
	return (
   
   value   )    => value;
}
function thrown() {
	throw (   
		 value   ) => value;
}
function* yielded() {
	yield    (value   ) => value;
	yield     (value   ) => value;
	yield (  
		 value   ) => value;
	const a = yield    (value   )    => value;
	yield*    (value   ) => [value];
}
const called = f(   
	(value   ) => value);
const property = { return:    
	(value   ) => value };

```

## prints {"typescript":true,"mode":"beautify"}: code

```
function returned() {
  return <T>(value: T) => value;
}
function returnedAcrossParameters() {
  return <T>(value: T): T => value;
}
function thrown() {
  throw <T>(value: T) => value;
}
function* yielded() {
  yield <T>(value: T) => value;
  yield <T>(value: T) => value;
  yield <T>(value: T) => value;
  const a = yield <T>(value: T): T => value;
  yield* <T>(value: T) => [value];
}
const called = f(<T>(value: T) => value);
const property = { return: <T>(value: T) => value };
```

## prints {"typescript":true,"mode":"minify"}: code

```
function returned(){return<T>(value:T)=>value}function returnedAcrossParameters(){return<T>(value:T):T=>value}function thrown(){throw<T>(value:T)=>value}function*yielded(){yield<T>(value:T)=>value;yield<T>(value:T)=>value;yield<T>(value:T)=>value;const a=yield<T>(value:T):T=>value;yield*<T>(value:T)=>[value]}const called=f(<T>(value:T)=>value);const property={return:<T>(value:T)=>value};
```
