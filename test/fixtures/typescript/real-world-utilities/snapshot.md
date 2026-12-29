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
