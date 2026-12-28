## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] name[20,24] ,[24,25] name[26,31] )[31,32] {[33,34] return[36,42] !/~[43,44] !/~[44,45] ([45,46] name[46,50] .[50,51] name[51,56] &&[57,59] !/~[60,61] name[61,66] .[66,67] name[67,72] )[72,73] ;[73,74] }[75,76] export[77,83] function[84,92] name[93,95] ([95,96] name[96,100] ,[100,101] name[102,107] )[107,108] {[109,110] return[112,118] !/~[119,120] !/~[120,121] ([121,122] name[122,126] .[126,127] name[127,132] ||[133,135] !/~[136,137] name[137,142] .[142,143] name[143,148] )[148,149] ;[149,150] }[151,152] export[153,159] function[160,168] name[169,175] ([175,176] name[176,180] ,[180,181] name[182,187] )[187,188] {[189,190] return[192,198] !/~[199,200] ([200,201] name[201,205] .[205,206] name[206,211] &&[212,214] name[215,220] .[220,221] name[221,226] )[226,227] ;[227,228] }[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: ExportNamedDeclaration[0,76]
    declaration: FunctionDeclaration[7,76]
      id: Identifier[16,19] name="and"
      params[0]: Identifier[20,24] name="left"
      params[1]: Identifier[26,31] name="right"
      body: BlockStatement[33,76]
        body: ReturnStatement[36,74]
          argument: UnaryExpression[43,73] prefix operator="!"
            argument: UnaryExpression[44,73] prefix operator="!"
              argument: LogicalExpression[46,72] operator="&&"
                left: MemberExpression[46,56]
                  object: Identifier[46,50] name="left"
                  property: Identifier[51,56] name="value"
                right: UnaryExpression[60,72] prefix operator="!"
                  argument: MemberExpression[61,72]
                    object: Identifier[61,66] name="right"
                    property: Identifier[67,72] name="value"
  body[1]: ExportNamedDeclaration[77,152]
    declaration: FunctionDeclaration[84,152]
      id: Identifier[93,95] name="or"
      params[0]: Identifier[96,100] name="left"
      params[1]: Identifier[102,107] name="right"
      body: BlockStatement[109,152]
        body: ReturnStatement[112,150]
          argument: UnaryExpression[119,149] prefix operator="!"
            argument: UnaryExpression[120,149] prefix operator="!"
              argument: LogicalExpression[122,148] operator="||"
                left: MemberExpression[122,132]
                  object: Identifier[122,126] name="left"
                  property: Identifier[127,132] name="value"
                right: UnaryExpression[136,148] prefix operator="!"
                  argument: MemberExpression[137,148]
                    object: Identifier[137,142] name="right"
                    property: Identifier[143,148] name="value"
  body[2]: ExportNamedDeclaration[153,230]
    declaration: FunctionDeclaration[160,230]
      id: Identifier[169,175] name="single"
      params[0]: Identifier[176,180] name="left"
      params[1]: Identifier[182,187] name="right"
      body: BlockStatement[189,230]
        body: ReturnStatement[192,228]
          argument: UnaryExpression[199,227] prefix operator="!"
            argument: LogicalExpression[201,226] operator="&&"
              left: MemberExpression[201,211]
                object: Identifier[201,205] name="left"
                property: Identifier[206,211] name="value"
              right: MemberExpression[215,226]
                object: Identifier[215,220] name="right"
                property: Identifier[221,226] name="value"
```

## prints {"mode":"beautify"}: code

```
export function and(left, right) {
  return !!(left.value && !right.value);
}
export function or(left, right) {
  return !!(left.value || !right.value);
}
export function single(left, right) {
  return !(left.value && right.value);
}
```

## prints {"mode":"minify"}: code

```
export function and(left,right){return!!(left.value&&!right.value)}export function or(left,right){return!!(left.value||!right.value)}export function single(left,right){return!(left.value&&right.value)}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":true}: code

```
export function and(e,u){return!(!e.value||u.value)}export function or(e,u){return!(!e.value&&u.value)}export function single(e,u){return!e.value||!u.value}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020},"mangle":false}: code

```
export function and(left,right){return!(!left.value||right.value)}export function or(left,right){return!(!left.value&&right.value)}export function single(left,right){return!left.value||!right.value}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{"ecma":2020,"conditionals":false},"mangle":false}: code

```
export function and(left,right){return!!(left.value&&!right.value)}export function or(left,right){return!!(left.value||!right.value)}export function single(left,right){return!left.value||!right.value}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":false,"mangle":false}: code

```
export function and(left,right){return!!(left.value&&!right.value)}export function or(left,right){return!!(left.value||!right.value)}export function single(left,right){return!(left.value&&right.value)}
```

## prints {"mode":"copy"}: code

```
export function and(left, right) {
	return !!(left.value && !right.value);
}
export function or(left, right) {
	return !!(left.value || !right.value);
}
export function single(left, right) {
	return !(left.value && right.value);
}

```
