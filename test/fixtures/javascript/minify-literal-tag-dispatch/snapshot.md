## tokenizes: tokens

```
export[0,6] const[7,12] name[13,22] =[23,24] ([25,26] name[26,31] )[31,32] =>[33,35] {[36,37] if[42,44] ([45,46] name[46,51] ==/!=/===/!==[52,55] string[56,65|57,64]="loading" )[65,66] {[67,68] return[77,83] num[84,85] ;[85,86] }[91,92] else[93,97] if[98,100] ([101,102] name[102,107] ==/!=/===/!==[108,111] string[112,119|113,118]="error" )[119,120] {[121,122] return[131,137] num[138,139] ;[139,140] }[145,146] else[147,151] {[152,153] return[162,168] num[169,170] ;[170,171] }[176,177] return[182,188] num[189,190] ;[190,191] }[192,193] ;[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body: ExportNamedDeclaration[0,194]
    declaration: VariableDeclaration[7,194] kind="const"
      declarations: VariableDeclarator[13,193]
        id: Identifier[13,22] name="IndexPage"
        init: ArrowFunctionExpression[25,193]
          params: Identifier[26,31] name="value"
          body: BlockStatement[36,193]
            body[0]: IfStatement[42,177]
              test: BinaryExpression[46,65] operator="==="
                left: Identifier[46,51] name="value"
                right: Literal[56,65] value="loading" raw="\"loading\""
              consequent: BlockStatement[67,92]
                body: ReturnStatement[77,86]
                  argument: Literal[84,85] value=1 raw="1"
              alternate: IfStatement[98,177]
                test: BinaryExpression[102,119] operator="==="
                  left: Identifier[102,107] name="value"
                  right: Literal[112,119] value="error" raw="\"error\""
                consequent: BlockStatement[121,146]
                  body: ReturnStatement[131,140]
                    argument: Literal[138,139] value=2 raw="2"
                alternate: BlockStatement[152,177]
                  body: ReturnStatement[162,171]
                    argument: Literal[169,170] value=3 raw="3"
            body[1]: ReturnStatement[182,191]
              argument: Literal[189,190] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
export const IndexPage = (value) => {
  if (value === "loading") {
    return 1;
  } else if (value === "error") {
    return 2;
  } else {
    return 3;
  }
  return 4;
};
```

## prints {"mode":"minify"}: code

```
export const IndexPage=value=>{if(value==="loading"){return 1}else if(value==="error"){return 2}else{return 3}return 4};
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false,"mode":"minify","sourceType":"module","module":true}: code

```
export const IndexPage=value=>"loading"===value?1:"error"===value?2:3;
```

## prints {"mode":"copy"}: code

```
export const IndexPage = (value) => {
    if (value === "loading") {
        return 1;
    } else if (value === "error") {
        return 2;
    } else {
        return 3;
    }
    return 4;
};

```

## prints {"mode":"minify","compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false}: code

```
export const IndexPage=value=>"loading"===value?1:"error"===value?2:3;
```
