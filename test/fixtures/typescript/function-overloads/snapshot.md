## blanks: code

```
;                                     
;                                    
function parse(value         )         {
	return Number(value);
}
;                                
export function exported(value         ) {}
;                                                   
;                                     
async function later() {}

```

## tokenizes: tokens

```
;[0,1] ;[39,40] function[77,85] name[86,91] ([91,92] name[92,97] )[106,107] {[116,117] return[119,125] name[126,132] ([132,133] name[133,138] )[138,139] ;[139,140] }[141,142] ;[143,144] export[177,183] function[184,192] name[193,201] ([201,202] name[202,207] )[216,217] {[218,219] }[219,220] ;[221,222] ;[274,275] name[313,318] function[319,327] name[328,333] ([333,334] )[334,335] {[336,337] }[337,338] end=339
```

## parses: tree

```
Program[0,339] sourceType="module"
  body[0]: FunctionDeclaration[77,142]
    id: Identifier[86,91] name="parse"
    params: Identifier[92,97] name="value"
    body: BlockStatement[116,142]
      body: ReturnStatement[119,140]
        argument: CallExpression[126,139]
          callee: Identifier[126,132] name="Number"
          arguments: Identifier[133,138] name="value"
  body[1]: ExportNamedDeclaration[177,220]
    declaration: FunctionDeclaration[184,220]
      id: Identifier[193,201] name="exported"
      params: Identifier[202,207] name="value"
      body: BlockStatement[218,220]
  body[2]: FunctionDeclaration[313,338] async
    id: Identifier[328,333] name="later"
    body: BlockStatement[336,338]
```

## prints {"mode":"beautify"}: code

```
function parse(value) {
  return Number(value);
}
export function exported(value) {}
async function later() {}
```

## prints {"mode":"minify"}: code

```
function parse(value){return Number(value)}export function exported(value){}async function later(){}
```

## prints {"mode":"copy"}: code

```
;                                     
;                                    
function parse(value         )         {
	return Number(value);
}
;                                
export function exported(value         ) {}
;                                                   
;                                     
async function later() {}

```
