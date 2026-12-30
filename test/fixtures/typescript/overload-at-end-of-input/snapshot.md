## blanks: code

```
function last()       {}
;                        
```

## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[22,23] }[23,24] ;[25,26] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,24]
    id: Identifier[9,13] name="last"
    body: BlockStatement[22,24]
```

## prints {"mode":"beautify"}: code

```
function last() {}
```

## prints {"mode":"minify"}: code

```
function last(){}
```

## prints {"mode":"copy"}: code

```
function last()       {}
;                        
```

## writes TypeScript's nodes: tree

```
Program[0,50] sourceType="module"
  body[0]: FunctionDeclaration[0,24]
    id: Identifier[9,13] name="last"
    returnType: TSTypeAnnotation[15,21]
      typeAnnotation: TSVoidKeyword[17,21]
    body: BlockStatement[22,24]
  body[1]: TSDeclareFunction[25,50]
    id: Identifier[34,42] name="overload"
    returnType: TSTypeAnnotation[44,50]
      typeAnnotation: TSVoidKeyword[46,50]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function last(): void {}
function overload(): void;
```

## prints {"typescript":true,"mode":"minify"}: code

```
function last():void{}function overload():void;
```
