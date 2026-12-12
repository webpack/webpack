## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[14,20] new[21,24] .[24,25] name[25,31] ;[31,32] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,34]
      body: ReturnStatement[14,32]
        argument: MetaProperty[21,31]
          meta: Identifier[21,24] name="new"
          property: Identifier[25,31] name="target"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return new.target;
}
```

## prints {"mode":"minify"}: code

```
function f(){return new.target}
```

## prints {"mode":"copy"}: code

```
function f(){ return new.target; }
```
