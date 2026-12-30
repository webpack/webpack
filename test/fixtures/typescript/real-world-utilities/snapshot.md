## blanks: code

```
;                             
                                                                 
  

export function debounce                                    (fn   , wait = 100)                                   {
	let timer                                           ;
	return (...args               )       => {
		if (timer !== undefined) clearTimeout(timer);
		timer = setTimeout(() => fn(...args), wait);
	};
}

export const isDefined =     (value                      )             => value != null;

export function assertNever(value       )        {
	throw new Error(`Unexpected ${value                     }`);
}

;               
                     
                         
  
 

export default function merge                                    (a   , b   )        {
	return { ...a, ...b }         ;
}

```

## tokenizes: tokens

```
;[0,1] export[101,107] function[108,116] name[117,125] ([161,162] name[162,164] ,[167,168] name[169,173] =[174,175] num[176,179] )[179,180] {[215,216] name[218,221] name[222,227] ;[270,271] return[273,279] ([280,281] ...[281,284] name[284,288] )[303,304] =>[311,313] {[314,315] if[318,320] ([321,322] name[322,327] ==/!=/===/!==[328,331] name[332,341] )[341,342] name[343,355] ([355,356] name[356,361] )[361,362] ;[362,363] name[366,371] =[372,373] name[374,384] ([384,385] ([385,386] )[386,387] =>[388,390] name[391,393] ([393,394] ...[394,397] name[397,401] )[401,402] ,[402,403] name[404,408] )[408,409] ;[409,410] }[412,413] ;[413,414] }[415,416] export[418,424] const[425,430] name[431,440] =[441,442] ([447,448] name[448,453] )[475,476] =>[489,491] name[492,497] ==/!=/===/!==[498,500] null[501,505] ;[505,506] export[508,514] function[515,523] name[524,535] ([535,536] name[536,541] )[548,549] {[557,558] throw[560,565] new[566,569] name[570,575] ([575,576] `[576,577] template[577,588] ${[588,590] name[590,595] }[616,617] template[617,617] `[617,618] )[618,619] ;[619,620] }[621,622] ;[624,625] export[695,701] default[702,709] function[710,718] name[719,724] ([760,761] name[761,762] ,[765,766] name[767,768] )[771,772] {[780,781] return[783,789] {[790,791] ...[792,795] name[795,796] ,[796,797] ...[798,801] name[801,802] }[803,804] ;[813,814] }[815,816] end=817
```

## parses: tree

```
Program[0,817] sourceType="module"
  body[0]: ExportNamedDeclaration[101,416]
    declaration: FunctionDeclaration[108,416]
      id: Identifier[117,125] name="debounce"
      params[0]: Identifier[162,164] name="fn"
      params[1]: AssignmentPattern[169,179]
        left: Identifier[169,173] name="wait"
        right: Literal[176,179] value=100 raw="100"
      body: BlockStatement[215,416]
        body[0]: VariableDeclaration[218,271] kind="let"
          declarations: VariableDeclarator[222,227]
            id: Identifier[222,227] name="timer"
        body[1]: ReturnStatement[273,414]
          argument: ArrowFunctionExpression[280,413]
            params: RestElement[281,288]
              argument: Identifier[284,288] name="args"
            body: BlockStatement[314,413]
              body[0]: IfStatement[318,363]
                test: BinaryExpression[322,341] operator="!=="
                  left: Identifier[322,327] name="timer"
                  right: Identifier[332,341] name="undefined"
                consequent: ExpressionStatement[343,363]
                  expression: CallExpression[343,362]
                    callee: Identifier[343,355] name="clearTimeout"
                    arguments: Identifier[356,361] name="timer"
              body[1]: ExpressionStatement[366,410]
                expression: AssignmentExpression[366,409] operator="="
                  left: Identifier[366,371] name="timer"
                  right: CallExpression[374,409]
                    callee: Identifier[374,384] name="setTimeout"
                    arguments[0]: ArrowFunctionExpression[385,402] expression
                      body: CallExpression[391,402]
                        callee: Identifier[391,393] name="fn"
                        arguments: SpreadElement[394,401]
                          argument: Identifier[397,401] name="args"
                    arguments[1]: Identifier[404,408] name="wait"
  body[1]: ExportNamedDeclaration[418,506]
    declaration: VariableDeclaration[425,506] kind="const"
      declarations: VariableDeclarator[431,505]
        id: Identifier[431,440] name="isDefined"
        init: ArrowFunctionExpression[447,505] expression
          params: Identifier[448,453] name="value"
          body: BinaryExpression[492,505] operator="!="
            left: Identifier[492,497] name="value"
            right: Literal[501,505] raw="null"
  body[2]: ExportNamedDeclaration[508,622]
    declaration: FunctionDeclaration[515,622]
      id: Identifier[524,535] name="assertNever"
      params: Identifier[536,541] name="value"
      body: BlockStatement[557,622]
        body: ThrowStatement[560,620]
          argument: NewExpression[566,619]
            callee: Identifier[570,575] name="Error"
            arguments: TemplateLiteral[576,618]
              quasis[0]: TemplateElement[577,588] value={"raw":"Unexpected ","cooked":"Unexpected "}
              quasis[1]: TemplateElement[617,617] value={"raw":"","cooked":""} tail
              expressions: Identifier[590,595] name="value"
  body[3]: ExportDefaultDeclaration[695,816]
    declaration: FunctionDeclaration[710,816]
      id: Identifier[719,724] name="merge"
      params[0]: Identifier[761,762] name="a"
      params[1]: Identifier[767,768] name="b"
      body: BlockStatement[780,816]
        body: ReturnStatement[783,814]
          argument: ObjectExpression[790,804]
            properties[0]: SpreadElement[792,796]
              argument: Identifier[795,796] name="a"
            properties[1]: SpreadElement[798,802]
              argument: Identifier[801,802] name="b"
```

## prints {"mode":"beautify"}: code

```
export function debounce(fn, wait = 100) {
  let timer;
  return (...args) => {
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

export const isDefined = (value) => value != null;

export function assertNever(value) {
  throw new Error(`Unexpected ${value}`);
}

export default function merge(a, b) {
  return { ...a, ...b };
}
```

## prints {"mode":"minify"}: code

```
export function debounce(fn,wait=100){let timer;return(...args)=>{if(timer!==undefined)clearTimeout(timer);timer=setTimeout(()=>fn(...args),wait)}}export const isDefined=value=>value!=null;export function assertNever(value){throw new Error(`Unexpected ${value}`)}export default function merge(a,b){return{...a,...b}}
```

## prints {"mode":"copy"}: code

```
;                             
                                                                 
  

export function debounce                                    (fn   , wait = 100)                                   {
	let timer                                           ;
	return (...args               )       => {
		if (timer !== undefined) clearTimeout(timer);
		timer = setTimeout(() => fn(...args), wait);
	};
}

export const isDefined =     (value                      )             => value != null;

export function assertNever(value       )        {
	throw new Error(`Unexpected ${value                     }`);
}

;               
                     
                         
  
 

export default function merge                                    (a   , b   )        {
	return { ...a, ...b }         ;
}

```

## writes TypeScript's nodes: tree

```
Program[0,817] sourceType="module"
  body[0]: ExportNamedDeclaration[0,99] exportKind="type"
    declaration: TSTypeAliasDeclaration[7,99]
      id: Identifier[12,23] name="DeepPartial"
      typeParameters: TSTypeParameterDeclaration[23,26]
        params: TSTypeParameter[24,25]
          name: Identifier[24,25] name="T"
      typeAnnotation: TSMappedType[29,98] optional=true
        key: Identifier[33,34] name="K"
        constraint: TSTypeOperator[38,45] operator="keyof"
          typeAnnotation: TSTypeReference[44,45]
            typeName: Identifier[44,45] name="T"
        typeAnnotation: TSConditionalType[49,95]
          checkType: TSIndexedAccessType[49,53]
            objectType: TSTypeReference[49,50]
              typeName: Identifier[49,50] name="T"
            indexType: TSTypeReference[51,52]
              typeName: Identifier[51,52] name="K"
          extendsType: TSObjectKeyword[62,68]
          trueType: TSTypeReference[71,88]
            typeName: Identifier[71,82] name="DeepPartial"
            typeArguments: TSTypeParameterInstantiation[82,88]
              params: TSIndexedAccessType[83,87]
                objectType: TSTypeReference[83,84]
                  typeName: Identifier[83,84] name="T"
                indexType: TSTypeReference[85,86]
                  typeName: Identifier[85,86] name="K"
          falseType: TSIndexedAccessType[91,95]
            objectType: TSTypeReference[91,92]
              typeName: Identifier[91,92] name="T"
            indexType: TSTypeReference[93,94]
              typeName: Identifier[93,94] name="K"
  body[1]: ExportNamedDeclaration[101,416] exportKind="value"
    declaration: FunctionDeclaration[108,416]
      id: Identifier[117,125] name="debounce"
      typeParameters: TSTypeParameterDeclaration[125,161]
        params: TSTypeParameter[126,160]
          name: Identifier[126,127] name="F"
          constraint: TSFunctionType[136,160]
            params: RestElement[137,151]
              argument: Identifier[140,144] name="args"
              typeAnnotation: TSTypeAnnotation[144,151]
                typeAnnotation: TSArrayType[146,151]
                  elementType: TSAnyKeyword[146,149]
            returnType: TSTypeAnnotation[153,160]
              typeAnnotation: TSVoidKeyword[156,160]
      params[0]: Identifier[162,167] name="fn"
        typeAnnotation: TSTypeAnnotation[164,167]
          typeAnnotation: TSTypeReference[166,167]
            typeName: Identifier[166,167] name="F"
      params[1]: AssignmentPattern[169,179]
        left: Identifier[169,173] name="wait"
        right: Literal[176,179] value=100 raw="100"
      returnType: TSTypeAnnotation[180,214]
        typeAnnotation: TSFunctionType[182,214]
          params: RestElement[183,205]
            argument: Identifier[186,190] name="args"
            typeAnnotation: TSTypeAnnotation[190,205]
              typeAnnotation: TSTypeReference[192,205]
                typeName: Identifier[192,202] name="Parameters"
                typeArguments: TSTypeParameterInstantiation[202,205]
                  params: TSTypeReference[203,204]
                    typeName: Identifier[203,204] name="F"
          returnType: TSTypeAnnotation[207,214]
            typeAnnotation: TSVoidKeyword[210,214]
      body: BlockStatement[215,416]
        body[0]: VariableDeclaration[218,271] kind="let"
          declarations: VariableDeclarator[222,270]
            id: Identifier[222,270] name="timer"
              typeAnnotation: TSTypeAnnotation[227,270]
                typeAnnotation: TSUnionType[229,270]
                  types[0]: TSTypeReference[229,258]
                    typeName: Identifier[229,239] name="ReturnType"
                    typeArguments: TSTypeParameterInstantiation[239,258]
                      params: TSTypeQuery[240,257]
                        exprName: Identifier[247,257] name="setTimeout"
                  types[1]: TSUndefinedKeyword[261,270]
        body[1]: ReturnStatement[273,414]
          argument: ArrowFunctionExpression[280,413]
            params: RestElement[281,303]
              argument: Identifier[284,288] name="args"
              typeAnnotation: TSTypeAnnotation[288,303]
                typeAnnotation: TSTypeReference[290,303]
                  typeName: Identifier[290,300] name="Parameters"
                  typeArguments: TSTypeParameterInstantiation[300,303]
                    params: TSTypeReference[301,302]
                      typeName: Identifier[301,302] name="F"
            returnType: TSTypeAnnotation[304,310]
              typeAnnotation: TSVoidKeyword[306,310]
            body: BlockStatement[314,413]
              body[0]: IfStatement[318,363]
                test: BinaryExpression[322,341] operator="!=="
                  left: Identifier[322,327] name="timer"
                  right: Identifier[332,341] name="undefined"
                consequent: ExpressionStatement[343,363]
                  expression: CallExpression[343,362]
                    callee: Identifier[343,355] name="clearTimeout"
                    arguments: Identifier[356,361] name="timer"
              body[1]: ExpressionStatement[366,410]
                expression: AssignmentExpression[366,409] operator="="
                  left: Identifier[366,371] name="timer"
                  right: CallExpression[374,409]
                    callee: Identifier[374,384] name="setTimeout"
                    arguments[0]: ArrowFunctionExpression[385,402] expression
                      body: CallExpression[391,402]
                        callee: Identifier[391,393] name="fn"
                        arguments: SpreadElement[394,401]
                          argument: Identifier[397,401] name="args"
                    arguments[1]: Identifier[404,408] name="wait"
  body[2]: ExportNamedDeclaration[418,506] exportKind="value"
    declaration: VariableDeclaration[425,506] kind="const"
      declarations: VariableDeclarator[431,505]
        id: Identifier[431,440] name="isDefined"
        init: ArrowFunctionExpression[443,505] expression
          typeParameters: TSTypeParameterDeclaration[443,447]
            params: TSTypeParameter[444,445]
              name: Identifier[444,445] name="T"
          params: Identifier[448,475] name="value"
            typeAnnotation: TSTypeAnnotation[453,475]
              typeAnnotation: TSUnionType[455,475]
                types[0]: TSTypeReference[455,456]
                  typeName: Identifier[455,456] name="T"
                types[1]: TSNullKeyword[459,463]
                types[2]: TSUndefinedKeyword[466,475]
          returnType: TSTypeAnnotation[476,488]
            typeAnnotation: TSTypePredicate[478,488]
              parameterName: Identifier[478,483] name="value"
              typeAnnotation: TSTypeAnnotation[487,488]
                typeAnnotation: TSTypeReference[487,488]
                  typeName: Identifier[487,488] name="T"
          body: BinaryExpression[492,505] operator="!="
            left: Identifier[492,497] name="value"
            right: Literal[501,505] raw="null"
  body[3]: ExportNamedDeclaration[508,622] exportKind="value"
    declaration: FunctionDeclaration[515,622]
      id: Identifier[524,535] name="assertNever"
      params: Identifier[536,548] name="value"
        typeAnnotation: TSTypeAnnotation[541,548]
          typeAnnotation: TSNeverKeyword[543,548]
      returnType: TSTypeAnnotation[549,556]
        typeAnnotation: TSNeverKeyword[551,556]
      body: BlockStatement[557,622]
        body: ThrowStatement[560,620]
          argument: NewExpression[566,619]
            callee: Identifier[570,575] name="Error"
            arguments: TemplateLiteral[576,618]
              quasis[0]: TemplateElement[577,588] value={"raw":"Unexpected ","cooked":"Unexpected "}
              quasis[1]: TemplateElement[617,617] value={"raw":"","cooked":""} tail
              expressions: TSAsExpression[590,616]
                expression: TSAsExpression[590,606]
                  expression: Identifier[590,595] name="value"
                  typeAnnotation: TSUnknownKeyword[599,606]
                typeAnnotation: TSStringKeyword[610,616]
  body[4]: TSModuleDeclaration[624,693] declare global kind="global"
    id: Identifier[632,638] name="global"
    body: TSModuleBlock[639,693]
      body: TSInterfaceDeclaration[642,691]
        id: Identifier[652,657] name="Array"
        typeParameters: TSTypeParameterDeclaration[657,660]
          params: TSTypeParameter[658,659]
            name: Identifier[658,659] name="T"
        body: TSInterfaceBody[661,691]
          body: TSMethodSignature[665,688] kind="method"
            key: Identifier[665,670] name="first"
            returnType: TSTypeAnnotation[672,687]
              typeAnnotation: TSUnionType[674,687]
                types[0]: TSTypeReference[674,675]
                  typeName: Identifier[674,675] name="T"
                types[1]: TSUndefinedKeyword[678,687]
  body[5]: ExportDefaultDeclaration[695,816] exportKind="value"
    declaration: FunctionDeclaration[710,816]
      id: Identifier[719,724] name="merge"
      typeParameters: TSTypeParameterDeclaration[724,760]
        params[0]: TSTypeParameter[725,741]
          name: Identifier[725,726] name="A"
          constraint: TSObjectKeyword[735,741]
        params[1]: TSTypeParameter[743,759]
          name: Identifier[743,744] name="B"
          constraint: TSObjectKeyword[753,759]
      params[0]: Identifier[761,765] name="a"
        typeAnnotation: TSTypeAnnotation[762,765]
          typeAnnotation: TSTypeReference[764,765]
            typeName: Identifier[764,765] name="A"
      params[1]: Identifier[767,771] name="b"
        typeAnnotation: TSTypeAnnotation[768,771]
          typeAnnotation: TSTypeReference[770,771]
            typeName: Identifier[770,771] name="B"
      returnType: TSTypeAnnotation[772,779]
        typeAnnotation: TSIntersectionType[774,779]
          types[0]: TSTypeReference[774,775]
            typeName: Identifier[774,775] name="A"
          types[1]: TSTypeReference[778,779]
            typeName: Identifier[778,779] name="B"
      body: BlockStatement[780,816]
        body: ReturnStatement[783,814]
          argument: TSAsExpression[790,813]
            expression: ObjectExpression[790,804]
              properties[0]: SpreadElement[792,796]
                argument: Identifier[795,796] name="a"
              properties[1]: SpreadElement[798,802]
                argument: Identifier[801,802] name="b"
            typeAnnotation: TSIntersectionType[808,813]
              types[0]: TSTypeReference[808,809]
                typeName: Identifier[808,809] name="A"
              types[1]: TSTypeReference[812,813]
                typeName: Identifier[812,813] name="B"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export function debounce<F extends (...args: any[]) => void>(
  fn: F,
  wait = 100,
): (...args: Parameters<F>) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<F>): void => {
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

export const isDefined = <T>(
  value: T | null | undefined,
): value is T => value != null;

export function assertNever(value: never): never {
  throw new Error(`Unexpected ${value as unknown as string}`);
}

declare global {
  interface Array<T> {
    first(): T | undefined;
  }
}

export default function merge<A extends object, B extends object>(
  a: A,
  b: B,
): A & B {
  return { ...a, ...b } as A & B;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
export type DeepPartial<T>={[K in keyof T]?:T[K]extends object?DeepPartial<T[K]>:T[K]};export function debounce<F extends(...args:any[])=>void>(fn:F,wait=100):(...args:Parameters<F>)=>void{let timer:ReturnType<typeof setTimeout>|undefined;return(...args:Parameters<F>):void=>{if(timer!==undefined)clearTimeout(timer);timer=setTimeout(()=>fn(...args),wait)}}export const isDefined=<T>(value:T|null|undefined):value is T=>value!=null;export function assertNever(value:never):never{throw new Error(`Unexpected ${value as unknown as string}`)}declare global{interface Array<T>{first():T|undefined}}export default function merge<A extends object,B extends object>(a:A,b:B):A&B{return{...a,...b}as A&B}
```
