## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: MetaProperty[0,11]
      meta: Identifier[0,6] name="import"
      property: Identifier[7,11] name="meta"
```

## parses {"options":{"sourceType":"commonjs"}}: tree

```
Program[0,11] sourceType="script"
  body: ExpressionStatement[0,11]
    expression: MetaProperty[0,11]
      meta: Identifier[0,6] name="import"
      property: Identifier[7,11] name="meta"
```

## parses {"options":{"sourceType":"commonjs"}}: errors

```
warning[0,6]:import-meta-outside-module
```

## parses {"options":{"sourceType":"event-handler"}}: tree

```
Program[0,11] sourceType="script"
  body: ExpressionStatement[0,11]
    expression: MetaProperty[0,11]
      meta: Identifier[0,6] name="import"
      property: Identifier[7,11] name="meta"
```

## parses {"options":{"sourceType":"event-handler"}}: errors

```
warning[0,6]:import-meta-outside-module
```

## prints {"mode":"beautify"}: code

```
import.meta;
```

## prints {"mode":"copy"}: code

```
import.meta
```
