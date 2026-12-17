## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] import[19,25] .[25,26] name[26,30] .[30,31] name[31,34] ;[34,35] export[37,43] function[44,52] name[53,57] ([57,58] name[58,62] )[62,63] {[64,65] if[68,70] ([71,72] !/~[72,73] name[73,77] )[77,78] return[79,85] null[86,90] ;[90,91] return[94,100] import[101,107] ([107,108] string[108,118|109,117]="./dep.js" )[118,119] .[119,120] name[120,124] ([124,125] ([125,126] name[126,129] )[129,130] =>[131,133] name[134,137] .[137,138] default[138,145] ||[146,148] name[149,152] .[152,153] name[153,158] )[158,159] ;[159,160] }[161,162] export[164,170] const[171,176] name[177,182] =[183,184] name[185,192] .[192,193] name[193,200] ([200,201] true[201,205] )[205,206] ;[206,207] end=208
```

## parses: tree

```
Program[0,208] sourceType="module"
  body[0]: ExportNamedDeclaration[0,35]
    declaration: VariableDeclaration[7,35] kind="const"
      declarations: VariableDeclarator[13,34]
        id: Identifier[13,16] name="url"
        init: MemberExpression[19,34]
          object: MetaProperty[19,30]
            meta: Identifier[19,25] name="import"
            property: Identifier[26,30] name="meta"
          property: Identifier[31,34] name="url"
  body[1]: ExportNamedDeclaration[37,162]
    declaration: FunctionDeclaration[44,162]
      id: Identifier[53,57] name="load"
      params: Identifier[58,62] name="flag"
      body: BlockStatement[64,162]
        body[0]: IfStatement[68,91]
          test: UnaryExpression[72,77] prefix operator="!"
            argument: Identifier[73,77] name="flag"
          consequent: ReturnStatement[79,91]
            argument: Literal[86,90] raw="null"
        body[1]: ReturnStatement[94,160]
          argument: CallExpression[101,159]
            callee: MemberExpression[101,124]
              object: ImportExpression[101,119]
                source: Literal[108,118] value="./dep.js" raw="\"./dep.js\""
              property: Identifier[120,124] name="then"
            arguments: ArrowFunctionExpression[125,158] expression
              params: Identifier[126,129] name="mod"
              body: LogicalExpression[134,158] operator="||"
                left: MemberExpression[134,145]
                  object: Identifier[134,137] name="mod"
                  property: Identifier[138,145] name="default"
                right: MemberExpression[149,158]
                  object: Identifier[149,152] name="mod"
                  property: Identifier[153,158] name="named"
  body[2]: ExportNamedDeclaration[164,207]
    declaration: VariableDeclaration[171,207] kind="const"
      declarations: VariableDeclarator[177,206]
        id: Identifier[177,182] name="ready"
        init: CallExpression[185,206]
          callee: MemberExpression[185,200]
            object: Identifier[185,192] name="Promise"
            property: Identifier[193,200] name="resolve"
          arguments: Literal[201,205] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
export const url = import.meta.url;

export function load(flag) {
  if (!flag) return null;
  return import("./dep.js").then((mod) => mod.default || mod.named);
}

export const ready = Promise.resolve(true);
```

## prints {"mode":"minify"}: code

```
export const url=import.meta.url;export function load(flag){if(!flag)return null;return import("./dep.js").then(mod=>mod.default||mod.named)}export const ready=Promise.resolve(true);
```

## prints {"mode":"copy"}: code

```
export const url = import.meta.url;

export function load(flag) {
  if (!flag) return null;
  return import("./dep.js").then((mod) => mod.default || mod.named);
}

export const ready = Promise.resolve(true);

```
